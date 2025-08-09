'use client';

import React, { useState, useEffect } from 'react';
import { Trophy, ChevronRight } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useThemeStore } from '@/lib/themeStore';
import { getThemeStyle, getThemeGradientStyle, getThemeBgStyle } from '@/utils/themeColors';

interface BigWin {
  id: string;
  username: string;
  amount: string;
  categoryLogo: string;
  categoryName: string;
  timestamp: string;
  isVip?: boolean;
}

interface RecentBigWinsProps {
  wins: BigWin[];
}

const RecentBigWins: React.FC<RecentBigWinsProps> = ({ wins }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { theme } = useThemeStore();

  // 生成掩码用户名
  const getMaskedUsername = (username: string) => {
    if (username.length <= 2) return username;
    return username.charAt(0) + username.charAt(1) + '****' + username.charAt(username.length - 1);
  };

  // 自动轮播
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % wins.length);
        setIsTransitioning(false);
      }, 150);
    }, 3000);

    return () => clearInterval(interval);
  }, [wins.length]);

  const currentWin = wins[currentIndex];

  return (
    <section className="mb-4">
      <div className="h-10 bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 rounded-lg flex items-center px-3 mx-4 relative overflow-hidden">
        {/* 背景动效线条 */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.3)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
            </defs>
            <path
              d="M0,50 Q25,30 50,50 T100,50"
              stroke="url(#flowGradient)"
              strokeWidth="1"
              fill="none"
              className="animate-pulse"
            />
            <path
              d="M0,30 Q25,50 50,30 T100,30"
              stroke="url(#flowGradient)"
              strokeWidth="0.5"
              fill="none"
              className="animate-pulse"
              style={{ animationDelay: '1s' }}
            />
          </svg>
        </div>

        {/* 左侧轮播内容 */}
        <div className="flex items-center gap-3 flex-1 overflow-hidden relative z-10">
          {/* 游戏分类logo */}
          <div className="w-6 h-6 flex-shrink-0">
            <img
              src={currentWin.categoryLogo}
              alt={currentWin.categoryName}
              className="w-full h-full object-contain"
            />
          </div>
          
          {/* 用户名掩码 + VIP装饰 */}
          <div className="flex items-center gap-1 flex-shrink-0">
            <span className={`text-white text-xs font-medium transition-opacity duration-150 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
              {getMaskedUsername(currentWin.username)}
            </span>
            {currentWin.isVip && (
              <div className="w-3 h-3 flex-shrink-0">
                <img
                  src="/images/vip/badge-diamond.webp"
                  alt="VIP"
                  className="w-full h-full object-contain"
                />
              </div>
            )}
          </div>
          
          {/* 时间 */}
          <span className={`text-white/80 text-xs flex-shrink-0 transition-opacity duration-150 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
            {currentWin.timestamp}
          </span>
          
          {/* 金币图标 + 金额（带光晕效果） */}
          <div className="flex items-center gap-1 flex-shrink-0">
            <span className="text-yellow-300 text-xs">₱</span>
            <span className={`text-yellow-300 text-xs font-bold transition-opacity duration-150 ${isTransitioning ? 'opacity-0' : 'opacity-100'} drop-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-[0_0_8px_rgba(255,255,0,0.6)]`}>
              {currentWin.amount}
            </span>
          </div>
        </div>
        
        {/* 右侧固定奖杯 */}
        <div className="flex items-center gap-1 flex-shrink-0 relative z-10">
          <Trophy size={16} className="text-blue-300 drop-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm" />
          <ChevronRight size={16} className="text-white/60" />
        </div>
      </div>
    </section>
  );
};

export default RecentBigWins; 