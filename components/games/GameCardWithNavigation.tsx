// ✅ GameCardWithNavigation.tsx
// components/games/GameCardWithNavigation.tsx
'use client';

import React, { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import GameCard from './GameCard';

interface GameCardWithNavigationProps {
  id: string;
  category?: string;
  cover: string;
  providerLogo: string;
  providerName: string;
  className?: string;
  size?: 'small' | 'normal' | 'large';
  [key: string]: any;
}

const GameCardWithNavigation = (props: GameCardWithNavigationProps) => {
  const router = useRouter();
  const locale = useLocale();
  const { id, category, ...rest } = props;

  // 优化的导航处理函数
  const handleClick = useCallback(() => {
    // 保存当前页面信息用于返回时恢复滚动位置
    const currentUrl = window.location.href;
    const currentScrollPosition = window.scrollY;
    
    // 保存返回URL和滚动位置到sessionStorage
    sessionStorage.setItem('gamePageReturnUrl', currentUrl);
    sessionStorage.setItem('gamePageScrollPosition', currentScrollPosition.toString());
    
    // 根据游戏类别进行不同的导航
    if (category === 'sports') {
      // 体育赛事导航到 /sports 页面
      router.push(`/${locale}/sports`);
    } else {
      // 其他游戏导航到游戏详情页面
      router.push(`/${locale}/game?gameId=${encodeURIComponent(id)}`);
    }
  }, [router, id, category]);

  return (
    <GameCard
      {...rest}
      onClick={handleClick}
    />
  );
};

export default GameCardWithNavigation;