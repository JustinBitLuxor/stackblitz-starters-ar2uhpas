// ✅ components/games/GameCardNew.tsx - 标准化版本
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Heart, Star, Flame } from 'lucide-react';
import { useTheme } from '@/theme/ThemeProvider';
import { useGame } from '@/hooks/useGame';
import type { Game } from '@/types/game';

interface GameCardProps {
  game: Game;
  className?: string;
  size?: 'small' | 'normal' | 'large';
  onClick?: (game: Game) => void;
  showFavoriteButton?: boolean;
  showGameInfo?: boolean;
}

const GameCardNew: React.FC<GameCardProps> = ({
  game,
  className = '',
  size = 'normal',
  onClick,
  showFavoriteButton = true,
  showGameInfo = true,
}) => {
  const [isInView, setIsInView] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [providerLogoError, setProviderLogoError] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  
  const { theme } = useTheme();
  const { isGameFavorited, toggleFavorite, addRecentGame } = useGame();

  // 检查游戏是否收藏
  const isFavorited = isGameFavorited(game.id);

  // 懒加载观察器
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(entry.target);
        }
      });
    });
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  // 大卡自动缩放动画
  useEffect(() => {
    if (size === 'large' && isInView) {
      const randomDelay = Math.random() * 2000;
      
      setTimeout(() => {
        setIsAnimating(true);
        setTimeout(() => setIsAnimating(false), 3000);
        
        const interval = setInterval(() => {
          setIsAnimating(true);
          setTimeout(() => setIsAnimating(false), 3000);
        }, 5000);

        return () => clearInterval(interval);
      }, randomDelay);
    }
  }, [size, isInView]);

  // 处理游戏卡点击
  const handleGameClick = () => {
    // 添加到最近游戏
    addRecentGame(game.id);
    
    // 调用外部点击处理器
    if (onClick) {
      onClick(game);
    }
  };

  // 处理收藏按钮点击
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(game.id);
  };

  // 根据尺寸确定样式
  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          logoSize: 'w-2.5 h-2.5 sm:w-3 sm:h-3',
          textSize: 'text-[8px] sm:text-[9px]',
          padding: 'p-0.5 sm:p-1',
          borderRadius: 'rounded-md',
          favoriteSize: 'w-5 h-5',
          favoriteIcon: 'w-3 h-3',
        };
      case 'large':
        return {
          logoSize: 'w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7',
          textSize: 'text-sm sm:text-base md:text-lg',
          padding: 'p-2.5 sm:p-3 md:p-4',
          borderRadius: 'rounded-xl',
          favoriteSize: 'w-10 h-10',
          favoriteIcon: 'w-5 h-5',
        };
      default: // normal
        return {
          logoSize: 'w-4 h-4 sm:w-4.5 sm:h-4.5',
          textSize: 'text-[10px] sm:text-[11px] md:text-[12px]',
          padding: 'p-1.5 sm:p-2',
          borderRadius: 'rounded-lg',
          favoriteSize: 'w-7 h-7',
          favoriteIcon: 'w-4 h-4',
        };
    }
  };

  const sizeStyles = getSizeStyles();

  return (
    <div
      ref={cardRef}
      className={`relative overflow-hidden bg-gray-100 ${sizeStyles.borderRadius} shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition-all duration-300 cursor-pointer group ${className}`}
      onClick={handleGameClick}
    >
      {/* 游戏封面图 */}
      {isInView && (
        <div className="w-full h-full overflow-hidden">
          <img
            src={imageError ? '/images/game-placeholder.jpg' : game.cover}
            alt={game.name}
            className={`w-full h-full transition-transform duration-300 object-cover ${
              size === 'large' && isAnimating 
                ? 'animate-zoom-pan' 
                : 'group-hover:scale-105'
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => {
              setImageError(true);
              setImageLoaded(true);
            }}
          />
        </div>
      )}

      {/* 加载状态 */}
      {!imageLoaded && isInView && (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse" />
      )}

      {/* 收藏按钮 */}
      {showFavoriteButton && (
        <button
          onClick={handleFavoriteClick}
          className={`absolute top-2 right-2 ${sizeStyles.favoriteSize} rounded-full flex items-center justify-center transition-all duration-200 z-30 ${
            isFavorited
              ? 'bg-red-500 text-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] scale-110'
              : 'bg-black/30 backdrop-blur-sm text-white hover:bg-red-500 hover:scale-110'
          }`}
          title={isFavorited ? '取消收藏' : '收藏游戏'}
        >
          <Heart className={`${sizeStyles.favoriteIcon} ${isFavorited ? 'fill-current' : ''}`} />
        </button>
      )}

      {/* 游戏标签（新游戏、热门等） */}
      {showGameInfo && (
        <div className="absolute top-2 left-2 flex flex-col gap-1 z-20">
          {/* 这里可以根据 game 的属性显示不同标签 */}
          {game.subCategory === 'new' && (
            <span className="px-2 py-1 bg-green-500 text-white text-xs font-bold rounded-full flex items-center gap-1">
              <Star className="w-3 h-3" />
              NEW
            </span>
          )}
          {game.subCategory === 'hot' && (
            <span className="px-2 py-1 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center gap-1">
              <Flame className="w-3 h-3" />
              HOT
            </span>
          )}
        </div>
      )}

      {/* 游戏信息覆盖层 */}
      {showGameInfo && size !== 'small' && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
            <h3 className="font-semibold text-sm truncate mb-1">{game.name}</h3>
            <div className="flex items-center justify-between">
              <span className="text-xs opacity-90">{game.category}</span>
              {isFavorited && (
                <Heart className="w-4 h-4 text-red-500 fill-current" />
              )}
            </div>
          </div>
        </div>
      )}

      {/* 厂商信息容器 */}
      <div className={`absolute bottom-0 left-0 ${sizeStyles.padding} z-20 w-full`}>
        <div className={`flex items-center ${size === 'small' ? 'gap-0.5' : 'gap-1'} w-full`}>
          {/* 厂商Logo */}
          <div className={`${sizeStyles.logoSize} flex-shrink-0`}>
            {!providerLogoError ? (
              <img
                src={game.providerLogo}
                alt={game.providerName}
                className="w-full h-full object-contain filter drop-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm"
                onError={() => setProviderLogoError(true)}
              />
            ) : (
              <div 
                className="w-full h-full rounded-full flex items-center justify-center text-white font-bold text-[8px] leading-none"
                style={{ background: 'var(--theme-gradient)' }}
              >
                {game.providerName.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          
          {/* 厂商名称 */}
          <div className="flex-1 min-w-0">
            <span
              className={`${sizeStyles.textSize} text-white font-medium drop-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm truncate block`}
              title={game.providerName}
              style={{
                fontSize: size === 'small' ? 'clamp(7px, 1.5vw, 10px)' : 'clamp(8px, 2vw, 16px)',
                lineHeight: '1.1',
                maxWidth: '100%',
                display: 'block',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}
            >
              {game.providerName}
            </span>
          </div>
        </div>
      </div>

      {/* 悬停效果增强 */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:to-transparent transition-all duration-300 pointer-events-none" />
    </div>
  );
};

export default GameCardNew;
