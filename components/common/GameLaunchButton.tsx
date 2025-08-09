'use client';

import React from 'react';
import { Play } from 'lucide-react';
import { useGameLaunch } from '@/contexts/GameLaunchContext';
import { useAuth } from '@/hooks/useAuth';
import { useLocale } from 'next-intl';

interface GameLaunchButtonProps {
  gameUrl?: string;
  className?: string;
  children?: React.ReactNode;
  variant?: 'default' | 'floating' | 'inline';
}

export default function GameLaunchButton({ 
  gameUrl, 
  className = '', 
  children,
  variant = 'default' 
}: GameLaunchButtonProps) {
  const { launchGame } = useGameLaunch();
  const { isLoggedIn } = useAuth();
  const locale = useLocale();

  const handleClick = () => {
    console.log('🎮 GameLaunchButton: Button clicked', {
      gameUrl,
      variant,
      isLoggedIn,
      currentPath: window.location.pathname,
      timestamp: new Date().toISOString()
    });
    
    if (!isLoggedIn) {
      // 如果未登录，保存当前URL并跳转到登录页
      console.log('🎮 GameLaunchButton: User not logged in, redirecting to auth');
      sessionStorage.setItem('redirectAfterLogin', window.location.href);
      window.location.href = `/${locale}/auth?mode=otp`;
      return;
    }
    
    // 保存当前页面信息，以便游戏页面可以正确返回
    if (window.location.pathname !== '/game') {
      const currentUrl = window.location.href; // 使用完整URL包括查询参数
      const currentScrollPosition = window.scrollY;
      
      console.log('🎮 GameLaunchButton: Saving return info', {
        currentUrl,
        currentScrollPosition,
        timestamp: new Date().toISOString()
      });
      
      // 保存返回URL和滚动位置到sessionStorage，供游戏页面使用
      sessionStorage.setItem('gamePageReturnUrl', currentUrl);
      sessionStorage.setItem('gamePageScrollPosition', currentScrollPosition.toString());
    }
    
    console.log('🎮 GameLaunchButton: Launching game via context');
    launchGame(gameUrl);
  };

  if (variant === 'floating') {
    return (
      <button
        onClick={handleClick}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-full shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-3xl transition-all duration-300 flex items-center justify-center text-white hover:scale-110 ${className}`}
        title="Launch Game"
      >
        <Play className="w-6 h-6" />
      </button>
    );
  }

  if (variant === 'inline') {
    return (
      <button
        onClick={handleClick}
        className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 hover:scale-105 ${className}`}
      >
        <Play className="w-4 h-4" />
        {children || 'Play Now'}
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={`flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 hover:scale-105 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl ${className}`}
    >
      <Play className="w-5 h-5" />
      {children || 'Launch Game'}
    </button>
  );
} 