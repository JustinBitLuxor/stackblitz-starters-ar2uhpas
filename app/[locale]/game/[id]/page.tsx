'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, Play, Heart, Share2, Star, Users, Clock, DollarSign } from 'lucide-react';
import LoginPromptModal from '@/components/common/LoginPromptModal';
import { getGameDetailsById, getRecommendedGames, GameDetails, Game, cleanupGameDetailsCache } from '@/utils/gameData';

export default function GameDetailPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const gameId = params.id as string;
  
  const [gameDetails, setGameDetails] = useState<GameDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const [recommendedGames, setRecommendedGames] = useState<Game[]>([]);
  const [loadingRecommendations, setLoadingRecommendations] = useState(false);

  // 优化的游戏数据加载函数
  const loadGameDetails = useCallback(async () => {
    console.log(`🎮 开始加载游戏详情: ${gameId}`);
    
    setLoading(true);
    
    try {
      // 首先检查是否有预加载的数据
      const preloadedParam = searchParams.get('preloaded');
      if (preloadedParam) {
        try {
          const preloadedDetails = JSON.parse(decodeURIComponent(preloadedParam)) as GameDetails;
          console.log('📦 使用预加载的游戏详情数据');
          setGameDetails(preloadedDetails);
          loadRecommendedGames(preloadedDetails);
          setLoading(false);
          return;
        } catch (error) {
          console.warn('⚠️ 预加载数据解析失败，回退到正常加载:', error);
        }
      }

      // 使用新的数据加载函数（已包含缓存）
      const gameDetails = await getGameDetailsById(gameId);
      if (gameDetails) {
        setGameDetails(gameDetails);
        
        // 异步加载推荐游戏
        loadRecommendedGames(gameDetails);
      } else {
        // 如果找不到游戏，使用默认数据
        const defaultGameDetails: GameDetails = {
          id: gameId,
          name: "Gates of Olympus",
          providerName: "Pragmatic Play",
          providerLogo: "/providers/Pragmatic_Play.svg",
          cover: "/games/Pragmatic_Play/Gates_of_Olympus.jpg",
          category: "slots",
          description: "Embark on a divine journey to Mount Olympus in this epic slot game. Zeus himself will guide you through ancient Greek mythology with stunning graphics and massive win potential.",
          rtp: "96.5%",
          volatility: "High",
          minBet: "₱0.20",
          maxBet: "₱100,000",
          maxWin: "5000x",
          features: ["Cascading Wins", "Multipliers", "Free Spins", "Bonus Buy"],
          theme: "Greek Mythology",
          rating: 4.8,
          players: 15420,
          isFavorite: false
        };
        
        setGameDetails(defaultGameDetails);
        
        // 异步加载推荐游戏
        loadRecommendedGames(defaultGameDetails);
      }
    } catch (error) {
      console.error('Failed to load game details:', error);
    } finally {
      setLoading(false);
    }
  }, [gameId, searchParams]);

  // 异步加载推荐游戏
  const loadRecommendedGames = useCallback(async (details: GameDetails) => {
    setLoadingRecommendations(true);
    try {
      const recommendations = await getRecommendedGames(details, 4);
      setRecommendedGames(recommendations);
    } catch (error) {
      console.error('Failed to load recommended games:', error);
    } finally {
      setLoadingRecommendations(false);
    }
  }, []);

  // 动态加载游戏数据
  useEffect(() => {
    loadGameDetails();
  }, [loadGameDetails]);

  // 组件卸载时清理
  useEffect(() => {
    return () => {
      // 清理任何可能的定时器
    };
  }, []);

  // 清理过期缓存
  useEffect(() => {
    const cleanupInterval = setInterval(() => {
      cleanupGameDetailsCache();
    }, 60000); // 每分钟清理一次
    
    return () => clearInterval(cleanupInterval);
  }, []);

  const handlePlayGame = () => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
    } else {
      // 直接进入游戏
      console.log('Entering game:', gameDetails?.name);
    }
  };

  const handleLogin = () => {
    // 这里应该跳转到登录页面
    router.push('/auth');
  };

  const toggleFavorite = () => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    
    if (gameDetails) {
      setGameDetails({
        ...gameDetails,
        isFavorite: !gameDetails.isFavorite
      });
    }
  };

  const handleBack = () => {
    // 使用 router.back() 返回上一页，不刷新
    // 这样可以保持父页面的状态，避免重新渲染
    router.back();
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-6">
          {/* 顶部导航栏骨架屏 */}
          <div className="bg-white/90 backdrop-blur-md fixed top-0 left-0 right-0 z-50 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm">
            <div className="max-w-4xl mx-auto px-3 sm:px-4 py-2 sm:py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 bg-gray-200 rounded"></div>
                  <div className="w-12 h-4 bg-gray-200 rounded"></div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                  <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
          
          {/* 主要内容骨架屏 */}
          <div className="pt-16">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* 左侧内容 */}
              <div className="lg:col-span-2 space-y-6">
                {/* 游戏封面骨架屏 */}
                <div className="aspect-square bg-gray-200 rounded-2xl relative overflow-hidden">
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="w-32 h-10 bg-white/20 rounded-lg"></div>
                  </div>
                </div>
                
                {/* 游戏信息骨架屏 */}
                <div className="space-y-4">
                  <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="flex gap-4">
                    <div className="h-8 bg-gray-200 rounded w-16"></div>
                    <div className="h-8 bg-gray-200 rounded w-16"></div>
                    <div className="h-8 bg-gray-200 rounded w-16"></div>
                  </div>
                </div>
                
                {/* 游戏特性骨架屏 */}
                <div className="space-y-3">
                  <div className="h-5 bg-gray-200 rounded w-24"></div>
                  <div className="flex flex-wrap gap-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="h-8 bg-gray-200 rounded-full w-20"></div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* 右侧内容 */}
              <div className="space-y-6">
                <div className="h-12 bg-gray-200 rounded-lg"></div>
                <div className="h-32 bg-gray-200 rounded-lg"></div>
                <div className="h-24 bg-gray-200 rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!gameDetails) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Game Not Found</h2>
          <p className="text-gray-600 mb-4">The game you&apos;re looking for doesn&apos;t exist.</p>
          <button
            onClick={() => router.push('/casino')}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Casino
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* 登录提示模态框 */}
      <LoginPromptModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={handleLogin}
        game={{
          title: gameDetails?.name || 'Game',
          provider: gameDetails?.providerName || 'Provider',
          icon: gameDetails?.cover || '/images/game-placeholder.jpg'
        }}
      />

      {/* 顶部导航栏 - 固定版 */}
      <div className="bg-white/90 backdrop-blur-md fixed top-0 left-0 right-0 z-50 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm">
        <div className="max-w-4xl mx-auto px-3 sm:px-4 py-2 sm:py-3">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBack}
              className="flex items-center gap-1.5 sm:gap-2 text-gray-700 hover:text-gray-900 transition-colors p-1.5 sm:p-2 rounded-lg hover:bg-gray-100"
            >
              <ChevronLeft size={18} className="sm:w-5 sm:h-5" />
              <span className="font-medium text-xs sm:text-sm">Back</span>
            </button>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                onClick={toggleFavorite}
                className={`p-2 sm:p-2.5 rounded-full transition-all duration-200 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] ${
                  gameDetails?.isFavorite 
                    ? 'bg-red-100 text-red-600 border border-red-200' 
                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <Heart size={16} className={`sm:w-4 sm:h-4 ${gameDetails?.isFavorite ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: gameDetails?.name || 'Game',
                      text: `Check out ${gameDetails?.name} on our platform!`,
                      url: window.location.href
                    });
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Link copied to clipboard!');
                  }
                }}
                className="p-2 sm:p-2.5 bg-white text-gray-600 rounded-full hover:bg-gray-50 transition-all duration-200 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] border border-gray-200"
              >
                <Share2 size={16} className="sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="max-w-4xl mx-auto px-3 sm:px-4 pt-16 sm:pt-20 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* 左侧：游戏展示区域 */}
          <div className="lg:col-span-2">
            {/* 游戏封面 - 优化版 */}
            <div className="mb-4 sm:mb-6 lg:mb-8">
              <div className="relative aspect-square bg-gradient-to-br from-gray-800 to-black rounded-lg sm:rounded-xl overflow-hidden group shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
                {/* 游戏封面图片 */}
                <img
                  src={gameDetails.cover}
                  alt={gameDetails.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.currentTarget.src = '/images/game-placeholder.jpg';
                  }}
                />
                
                {/* 底部黑色到透明渐变遮罩 */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              </div>
              
              {/* 封面图下方中央 Play Now 按钮 */}
              <div className="flex justify-center mt-4 sm:mt-6">
                <button
                  onClick={handlePlayGame}
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 sm:px-10 lg:px-12 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base lg:text-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2 sm:gap-3 relative overflow-hidden group animate-pulse"
                  style={{
                    boxShadow: '0 10px 25px -5px rgba(147, 51, 234, 0.4), 0 10px 10px -5px rgba(147, 51, 234, 0.3)'
                  }}
                >
                  {/* Enhanced glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10">Play Now</span>
                </button>
              </div>
            </div>

            {/* 游戏信息 */}
            <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-6 xl:p-8 mb-4 sm:mb-6 lg:mb-8 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm border border-gray-100">
              {/* 游戏标题和基本信息 */}
              <div className="py-4">
                <h1 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight">{gameDetails.name}</h1>
                
                {/* 厂商、评分、玩家数、收藏人数一行展示 */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 lg:gap-6 text-xs sm:text-sm text-gray-600">
                  <div className="flex items-center gap-1 sm:gap-2">
                    <img src={gameDetails.providerLogo} alt={gameDetails.providerName} className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                    <span className="font-medium truncate">{gameDetails.providerName}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star size={12} className="sm:w-3 sm:h-3 lg:w-4 lg:h-4 text-yellow-400 fill-current" />
                    <span className="font-medium">{gameDetails.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={12} className="sm:w-3 sm:h-3 lg:w-4 lg:h-4" />
                    <span className="font-medium">{gameDetails.players.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart size={12} className="sm:w-3 sm:h-3 lg:w-4 lg:h-4 text-red-400" />
                    <span className="font-medium">1.2k</span>
                  </div>
                </div>
              </div>

              {/* 游戏描述 */}
              <div className="border-b border-gray-200 pb-4 sm:pb-6 mb-4 sm:mb-6">
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base lg:text-lg">{gameDetails.description}</p>
              </div>

              {/* 游戏特性 - 左对齐，移除 Max Win */}
              <div className="py-4">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Game Features</h3>
                <div className="flex flex-wrap gap-1.5 sm:gap-2 lg:gap-3">
                  {gameDetails.features.filter(feature => feature !== "Max Win").map((feature, index) => (
                    <button
                      key={index}
                      onClick={() => router.push(`/casino?feature=${feature.toLowerCase().replace(/\s+/g, '-')}`)}
                      className="group relative px-3 sm:px-4 lg:px-6 py-2 sm:py-2.5 lg:py-3 bg-gray-100 rounded-full shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition-all duration-200 border border-gray-200/50 hover:border-gray-300/50"
                    >
                      <span className="font-semibold text-xs sm:text-sm lg:text-base whitespace-nowrap">{feature}</span>
                      {/* Tooltip - 仅在桌面端显示 */}
                      <div className="hidden lg:block absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                        Click to see more {feature} games
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 统计信息卡片 - RTP / Volatility / Max Win */}
              <div className="py-4">
                <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6">
                  <div className="group relative p-3 sm:p-4 lg:p-6 bg-green-50 rounded-lg sm:rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition-all duration-200 hover:scale-105 border border-green-200/50">
                    <div className="text-center">
                      <div className="text-lg sm:text-xl lg:text-2xl font-bold text-green-700 mb-1">{gameDetails.rtp}</div>
                      <div className="text-xs sm:text-sm lg:text-base text-green-600 font-medium">RTP</div>
                    </div>
                    {/* Tooltip - 仅在桌面端显示 */}
                    <div className="hidden lg:block absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                      Return to Player percentage
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                    </div>
                  </div>
                  
                  <div className="group relative p-3 sm:p-4 lg:p-6 bg-orange-50 rounded-lg sm:rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition-all duration-200 hover:scale-105 border border-orange-200/50">
                    <div className="text-center">
                      <div className="text-lg sm:text-xl lg:text-2xl font-bold text-orange-700 mb-1">{gameDetails.volatility}</div>
                      <div className="text-xs sm:text-sm lg:text-base text-orange-600 font-medium">Volatility</div>
                    </div>
                    {/* Tooltip - 仅在桌面端显示 */}
                    <div className="hidden lg:block absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                      Risk level of the game
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                    </div>
                  </div>
                  
                  <div className="group relative p-3 sm:p-4 lg:p-6 bg-gray-100 rounded-lg sm:rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition-all duration-200 hover:scale-105 border border-gray-200/50">
                    <div className="text-center">
                      <div className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-1">{gameDetails.maxWin}</div>
                      <div className="text-xs sm:text-sm lg:text-base text-gray-600 font-medium">Max Win</div>
                    </div>
                    {/* Tooltip - 仅在桌面端显示 */}
                    <div className="hidden lg:block absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                      Maximum possible win multiplier
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 投注范围 */}
              <div className="py-4">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Betting Range</h3>
                <div className="space-y-2 sm:space-y-3 lg:space-y-4">
                  <div className="flex items-center justify-between p-2.5 sm:p-3 lg:p-4 bg-green-50 rounded-lg border border-green-200/50">
                    <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-3">
                      <DollarSign size={14} className="sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-green-600" />
                      <span className="text-gray-700 font-medium text-xs sm:text-sm lg:text-base">Min Bet</span>
                    </div>
                    <span className="font-bold text-green-700 text-sm sm:text-base lg:text-lg">{gameDetails.minBet}</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 sm:p-3 lg:p-4 bg-orange-50 rounded-lg border border-orange-200/50">
                    <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-3">
                      <DollarSign size={14} className="sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-orange-600" />
                      <span className="text-gray-700 font-medium text-xs sm:text-sm lg:text-base">Max Bet</span>
                    </div>
                    <span className="font-bold text-orange-700 text-sm sm:text-base lg:text-lg">{gameDetails.maxBet}</span>
                  </div>
                </div>
              </div>

              {/* 菲律宾本地化信息 */}
              <div className="py-4">
                <div className="bg-blue-50 rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-6 border border-blue-200/50">
                  <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-3 mb-2 sm:mb-3 lg:mb-4">
                    <Clock size={16} className="sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-blue-600" />
                    <h3 className="text-base sm:text-lg lg:text-xl font-bold text-blue-900">24/7 Filipino Support</h3>
                  </div>
                  <p className="text-blue-800 text-xs sm:text-sm lg:text-base leading-relaxed">
                    We speak Tagalog and English. Get help anytime, anywhere.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* You May Also Like 推荐模块 */}
          <div className="py-4 sm:py-6 lg:py-8">
            <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-6 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm border border-gray-100">
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-3 sm:mb-4 lg:mb-6">You May Also Like</h3>
              
              {loadingRecommendations ? (
                <div className="flex space-x-3 sm:space-x-4 overflow-x-auto pb-2">
                  {[...Array(4)].map((_, index) => (
                    <div key={index} className="flex-shrink-0 w-40 sm:w-48 lg:w-56 animate-pulse">
                      <div className="aspect-[3/4] bg-gray-200 rounded-lg mb-2 sm:mb-3"></div>
                      <div className="h-3 sm:h-4 bg-gray-200 rounded w-3/4 mb-1 sm:mb-2"></div>
                      <div className="h-2 sm:h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  ))}
                </div>
              ) : recommendedGames.length > 0 ? (
                <div className="flex space-x-3 sm:space-x-4 overflow-x-auto pb-2 scrollbar-hide">
                  {recommendedGames.map((game) => (
                    <div
                      key={game.id}
                      onClick={() => router.push(`/game/${game.id}`)}
                      className="flex-shrink-0 w-40 sm:w-48 lg:w-56 cursor-pointer group"
                    >
                      <div className="relative aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden mb-2 sm:mb-3 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm group-hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] duration-200">
                        <img
                          src={game.cover}
                          alt={game.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            e.currentTarget.src = '/images/game-placeholder.jpg';
                          }}
                        />
                        {/* 悬浮播放按钮 */}
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                          <div className="bg-white/90 backdrop-blur-sm rounded-full p-1.5 sm:p-2">
                            <Play size={14} className="sm:w-4 sm:h-4" />
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-0.5 sm:space-y-1">
                        <h4 className="font-semibold text-gray-900 text-xs sm:text-sm lg:text-base line-clamp-2 group-hover:text-gray-900 transition-colors">
                          {game.name}
                        </h4>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-0.5 sm:gap-1">
                            <img 
                              src={game.providerLogo} 
                              alt={game.providerName} 
                              className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 bg-white rounded p-0.5" 
                            />
                            <span className="text-xs text-gray-600 truncate">{game.providerName}</span>
                          </div>
                          <span className="text-xs font-medium text-green-600">₱0.20</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 sm:py-8">
                  <p className="text-gray-500 text-xs sm:text-sm lg:text-base">No recommendations available at the moment.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
} 