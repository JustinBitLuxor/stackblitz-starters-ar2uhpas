// ✅ components/games/GameCard.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '@/theme/ThemeProvider';

interface GameCardProps {
  cover: string;
  providerLogo: string;
  providerName: string;
  className?: string;
  size?: 'small' | 'normal' | 'large';
  onClick?: () => void;
}

const GameCard: React.FC<GameCardProps> = ({
  cover,
  providerLogo,
  providerName,
  className = '',
  size = 'normal',
  onClick,
}) => {
  const [isInView, setIsInView] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [providerLogoError, setProviderLogoError] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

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

  // 只对大卡添加自动缩放动画，并添加随机延迟避免动作一致
  useEffect(() => {
    if (size === 'large' && isInView) {
      // 随机延迟，让不同大卡的动画错开
      const randomDelay = Math.random() * 2000; // 0-2秒随机延迟
      
      setTimeout(() => {
        // 立即开始第一次动画
        setIsAnimating(true);
        setTimeout(() => setIsAnimating(false), 3000);
        
        // 然后每5秒重复一次
        const interval = setInterval(() => {
          setIsAnimating(true);
          setTimeout(() => setIsAnimating(false), 3000);
        }, 5000);

        return () => clearInterval(interval);
      }, randomDelay);
    }
  }, [size, isInView]);

  // 根据尺寸确定样式
  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          logoSize: 'w-2.5 h-2.5 sm:w-3 sm:h-3',
          textSize: 'text-[8px] sm:text-[9px]',
          padding: 'p-0.5 sm:p-1',
          borderRadius: 'rounded-md',
        };
      case 'large':
        return {
          logoSize: 'w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7',
          textSize: 'text-sm sm:text-base md:text-lg',
          padding: 'p-2.5 sm:p-3 md:p-4',
          borderRadius: 'rounded-xl',
        };
      default: // normal
        return {
          logoSize: 'w-4 h-4 sm:w-4.5 sm:h-4.5',
          textSize: 'text-[10px] sm:text-[11px] md:text-[12px]',
          padding: 'p-1.5 sm:p-2',
          borderRadius: 'rounded-lg',
        };
    }
  };

  const sizeStyles = getSizeStyles();

  return (
    <div
      ref={cardRef}
      className={`relative overflow-hidden bg-gray-100 ${sizeStyles.borderRadius} shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition-all duration-300 cursor-pointer group ${className}`}
      onClick={onClick}
    >
      {/* 游戏封面图 */}
      {isInView && (
        <div className="w-full h-full overflow-hidden">
          <img
            src={imageError ? '/images/game-placeholder.jpg' : cover}
            alt="Game Cover"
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

      {/* 厂商信息容器 - 优化位置，更靠近左下角 */}
      <div className={`absolute bottom-0 left-0 ${sizeStyles.padding} z-20 w-full`}>
        <div className={`flex items-center ${size === 'small' ? 'gap-0.5' : 'gap-1'} w-full`}>
          {/* 厂商Logo */}
          <div className={`${sizeStyles.logoSize} flex-shrink-0`}>
            {!providerLogoError ? (
              <img
                src={providerLogo}
                alt={providerName}
                className="w-full h-full object-contain filter drop-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm"
                onError={() => setProviderLogoError(true)}
              />
            ) : (
              <div 
                className="w-full h-full rounded-full flex items-center justify-center text-white font-bold text-[8px] leading-none"
                style={{ background: 'var(--theme-gradient)' }}
              >
                {providerName.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          
          {/* 厂商名称 - 单行显示，自适应等比缩小，超出时省略号 */}
          <div className="flex-1 min-w-0">
            <span
              className={`${sizeStyles.textSize} text-white font-medium drop-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm truncate block`}
              title={providerName}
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
              {providerName}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameCard;
