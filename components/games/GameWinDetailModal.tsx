'use client';

import React, { useState, useEffect } from 'react';
import { X, Share2, Play, Clock, Trophy, Zap, Crown, Star, TrendingUp, Users, DollarSign, Target, Copy, ExternalLink } from 'lucide-react';
import { useTheme } from '@/theme/ThemeProvider';

interface GameWinDetailData {
  id: string;
  gameId: string;
  gameName: string;
  gameCover: string;
  providerName: string;
  providerLogo?: string;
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
  gameResult?: string;
  gameTheme?: string;
  rtp?: string;
  volatility?: string;
}

interface GameWinDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: GameWinDetailData | null;
}

// 游戏分类配置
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

export default function GameWinDetailModal({ isOpen, onClose, data }: GameWinDetailModalProps) {
  const { theme } = useTheme();
  const [isAnimating, setIsAnimating] = useState(false);
  const [showShareOptions, setShowShareOptions] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);



  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showShareOptions) {
        const target = event.target as Element;
        if (!target.closest('.share-dropdown')) {
          setShowShareOptions(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showShareOptions]);

  const handleClose = () => {
    setIsAnimating(false);
    setTimeout(() => {
      onClose();
    }, 200);
  };

  const formatAmount = (amount: number) => {
    if (amount >= 1000000) {
      return `₱${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
      return `₱${(amount / 1000).toFixed(1)}K`;
    }
    return `₱${amount.toLocaleString()}`;
  };

  const formatTimeAgo = (timestamp: string) => {
    // 直接返回传入的时间戳，因为它已经是正确的格式 "Aug 6, 8:33 AM"
    return timestamp;
  };

  const getVipIcon = (level: number) => {
    return vipLevelIcons[level as keyof typeof vipLevelIcons] || '/images/vip/bronze.png';
  };

  const handleShare = () => {
    setShowShareOptions(!showShareOptions);
  };

  const handleCopyLink = async () => {
    if (!data) return;
    
    const shareText = `🎰 Just won ₱${formatAmount(data.profit)} playing ${data.gameName}! ${data.multiplier ? `${data.multiplier}x multiplier!` : ''} 🔥`;
    const shareUrl = `${window.location.origin}/game/${data.gameId}`;
    
    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      setCopySuccess(true);
      setShowShareOptions(false);
      
      // Reset success state after 2 seconds
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleShareToSocial = async () => {
    if (!data) return;
    
    const shareText = `🎰 Just won ₱${formatAmount(data.profit)} playing ${data.gameName}! ${data.multiplier ? `${data.multiplier}x multiplier!` : ''} 🔥`;
    const shareUrl = `${window.location.origin}/game/${data.gameId}`;
    
    // Check if Web Share API is supported (mobile devices)
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Amazing Win!',
          text: shareText,
          url: shareUrl,
        });
        setShowShareOptions(false);
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      // Fallback for desktop - copy to clipboard
      try {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
        setCopySuccess(true);
        setShowShareOptions(false);
        setTimeout(() => setCopySuccess(false), 2000);
      } catch (err) {
        console.error('Failed to copy:', err);
      }
    }
  };

  const handlePlayGame = () => {
    if (data) {
      // 跳转到游戏页面
      window.open(`/game/${data.gameId}`, '_blank');
    }
  };

  const handleReplay = () => {
    // 这里可以实现重播功能
    console.log('Replay game result');
  };

  if (!isOpen || !data) return null;

  const category = categoryConfig[data.category as keyof typeof categoryConfig] || categoryConfig.slots;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* 背景遮罩 */}
      <div 
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isAnimating ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={handleClose}
      />
      
      {/* 模态框内容 */}
      <div 
        className={`relative w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl transform transition-all duration-300 ${
          isAnimating ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
      >
        {/* 关闭按钮 */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/20 backdrop-blur-sm text-white hover:bg-black/30 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* 游戏封面区域 */}
        <div className="relative h-48 rounded-t-2xl overflow-hidden">
          <img
            src={data.gameCover}
            alt={data.gameName}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = '/images/game-placeholder.jpg';
            }}
          />
          
          {/* 渐变遮罩 */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* 游戏信息覆盖层 */}
          <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-bold truncate">{data.gameName}</h2>
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${category.bgColor} text-gray-700 dark:text-gray-200`}>
                {category.icon} {category.name}
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-sm opacity-90">
              <span>{data.providerName}</span>
              {data.rtp && (
                <>
                  <span>•</span>
                  <span>RTP: {data.rtp}</span>
                </>
              )}
            </div>
          </div>

          {/* 盈利标签 */}
          <div className="absolute top-4 left-4">
            <div className="flex items-center gap-2">
              {data.isNew && (
                <div className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full animate-pulse">
                  NEW
                </div>
              )}
              {data.isHighlighted && (
                <div className="px-2 py-1 bg-yellow-500 text-white text-xs font-bold rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3" />
                  HOT
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 主要内容区域 */}
        <div className="p-6">
          {/* 玩家信息 */}
          <div className="flex items-center gap-3 mb-6">
            <div className="relative">
              <img
                src={data.playerAvatar}
                alt="Player"
                className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-gray-700 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]"
                onError={(e) => {
                  e.currentTarget.src = '/images/vip/persona/8fcfd0d02a3d367898f49563faa1e532.avif';
                }}
              />
              {data.vipLevel && (
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] border-2 border-white dark:border-gray-700">
                  <img 
                    src={getVipIcon(data.vipLevel)} 
                    alt={`VIP ${data.vipLevel}`}
                    className="w-4 h-4 object-contain"
                    onError={(e) => {
                      e.currentTarget.src = '/images/vip/bronze.png';
                    }}
                  />
                </div>
              )}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-gray-900 dark:text-white">{data.player}</span>
                {data.vipLevel && <span className="text-xs text-gray-500">VIP {data.vipLevel}</span>}
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Clock className="w-3 h-3" />
                <span>{formatTimeAgo(data.timestamp)}</span>
                {data.winStreak && data.winStreak > 1 && (
                  <>
                    <span>•</span>
                    <div className="flex items-center gap-1 text-orange-500">
                      <TrendingUp className="w-3 h-3" />
                      <span>{data.winStreak} Win Streak</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* 盈利数据 */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-green-700 dark:text-green-300">Payout</span>
              </div>
              <div className="text-xl font-bold text-green-600 dark:text-green-400">
                {formatAmount(data.profit)}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Multiplier</span>
              </div>
              <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                {data.multiplier ? `${data.multiplier}x` : 'N/A'}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-medium text-purple-700 dark:text-purple-300">Bet Amount</span>
              </div>
              <div className="text-lg font-bold text-purple-600 dark:text-purple-400">
                {data.betAmount ? formatAmount(data.betAmount) : 'N/A'}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-orange-600" />
                <span className="text-sm font-medium text-orange-700 dark:text-orange-300">Win Type</span>
              </div>
              <div className="text-sm font-bold text-orange-600 dark:text-orange-400 capitalize">
                {data.type === 'latest' ? 'Latest Win' : data.type === 'bigwin' ? 'Big Win' : 'High Multiplier'}
              </div>
            </div>
          </div>

          {/* 游戏统计信息 */}
          {data.rtp && (
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 mb-6">
              <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Game Stats</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">RTP:</span>
                  <span className="ml-2 font-medium text-gray-900 dark:text-white">{data.rtp}</span>
                </div>
                {data.volatility && (
                  <div>
                    <span className="text-gray-500">Volatility:</span>
                    <span className="ml-2 font-medium text-gray-900 dark:text-white">{data.volatility}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 操作按钮 */}
          <div className="flex gap-3">
            <button
              onClick={handlePlayGame}
              className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-4 rounded-xl font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4" />
              Play Now
            </button>
            
            <button
              onClick={handleReplay}
              className="px-4 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <Trophy className="w-4 h-4" />
            </button>
            
            <button
              onClick={handleShare}
              className={`share-dropdown px-4 py-3 border rounded-xl transition-all duration-200 relative ${
                showShareOptions 
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                  : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              <Share2 className="w-4 h-4" />
              
              {/* 分享选项 */}
              {showShareOptions && (
                <div className="share-dropdown absolute bottom-full right-0 mb-2 bg-white dark:bg-gray-800 rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl border border-gray-200 dark:border-gray-700 p-1 min-w-[160px]">
                  <div 
                    onClick={handleCopyLink}
                    className="flex items-center gap-3 w-full text-left px-4 py-3 text-xs hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg cursor-pointer transition-colors"
                  >
                    <Copy className="w-4 h-4 text-gray-500" />
                    <span className="whitespace-nowrap">Copy Link</span>
                  </div>
                  <div 
                    onClick={handleShareToSocial}
                    className="flex items-center gap-3 w-full text-left px-4 py-3 text-xs hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg cursor-pointer transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-gray-500" />
                    <span className="whitespace-nowrap">Share to Social</span>
                  </div>
                </div>
              )}
              
              {/* 复制成功提示 */}
              {copySuccess && (
                <div className="absolute bottom-full right-0 mb-2 bg-green-500 text-white px-3 py-2 rounded-lg text-xs whitespace-nowrap shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
                  ✓ Copied to clipboard!
                </div>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 