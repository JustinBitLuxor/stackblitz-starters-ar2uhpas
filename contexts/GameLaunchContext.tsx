'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { getRandomGameLink } from '@/utils/gameLinks';

interface GameLaunchContextType {
  launchGame: (gameUrl?: string) => void;
  launchRandomGame: () => void;
}

const GameLaunchContext = createContext<GameLaunchContextType | undefined>(undefined);

export function GameLaunchProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const locale = useLocale();

  const launchGame = useCallback((gameUrl?: string) => {
    const url = gameUrl || getRandomGameLink();
    
    // 保存当前页面信息用于返回时恢复滚动位置
    const currentUrl = window.location.href;
    const currentScrollPosition = window.scrollY;
    
    // 保存返回URL和滚动位置到sessionStorage
    sessionStorage.setItem('gamePageReturnUrl', currentUrl);
    sessionStorage.setItem('gamePageScrollPosition', currentScrollPosition.toString());
    
    console.log('🚀 GameLaunchContext: Launching game', {
      gameUrl,
      finalUrl: url,
      currentPath: window.location.pathname,
      timestamp: new Date().toISOString()
    });
    
    router.push(`/${locale}/game?gameUrl=${encodeURIComponent(url)}`);
  }, [router]);

  const launchRandomGame = useCallback(() => {
    const randomUrl = getRandomGameLink();
    
    // 保存当前页面信息用于返回时恢复滚动位置
    const currentUrl = window.location.href;
    const currentScrollPosition = window.scrollY;
    
    // 保存返回URL和滚动位置到sessionStorage
    sessionStorage.setItem('gamePageReturnUrl', currentUrl);
    sessionStorage.setItem('gamePageScrollPosition', currentScrollPosition.toString());
    
    console.log('🎲 GameLaunchContext: Launching random game', {
      randomUrl,
      currentPath: window.location.pathname,
      timestamp: new Date().toISOString()
    });
    
    router.push(`/${locale}/game?gameUrl=${encodeURIComponent(randomUrl)}`);
  }, [router]);

  return (
    <GameLaunchContext.Provider value={{ launchGame, launchRandomGame }}>
      {children}
    </GameLaunchContext.Provider>
  );
}

export function useGameLaunch() {
  const context = useContext(GameLaunchContext);
  if (context === undefined) {
    throw new Error('useGameLaunch must be used within a GameLaunchProvider');
  }
  return context;
} 