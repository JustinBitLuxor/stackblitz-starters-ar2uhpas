'use client';
import React, { useEffect } from 'react';
import HeaderCarousel from '@/components/home/HeaderCarousel';
import GameCategories from '@/components/home/GameCategories';
import LatestBetsSection from '@/components/home/LatestBetsSection';
import PopularGamesSection from '@/components/games/PopularGamesSection';
import HorizontalGameSection from '@/components/games/HorizontalGameSection';
import TournamentSection from '@/components/games/TournamentSection';
import { getGamesByCategory } from '@/utils/gameData';
import RecentlyPlaySection from '@/components/games/RecentlyPlaySection';
import { useHomePageStore } from '@/stores/homePageStore';

export default function Page() {
  const {
    allGames,
    popularGames,
    slotsGames,
    liveCasinoGames,
    tournamentGames,
    isDataLoaded,
    isLoading,
    setGames,
    setDataLoaded,
    setLoading
  } = useHomePageStore();

  // 加载游戏数据 - 只在首次加载时执行
  useEffect(() => {
    // 如果数据已经加载过，不再重复加载
    if (isDataLoaded) return;

    setLoading(true);
    
    // 从多个分类获取游戏数据
    const slotsGamesData = getGamesByCategory('slots');
    const casinoGamesData = getGamesByCategory('casino');
    const fishingGamesData = getGamesByCategory('fishing');
    
    // 合并所有游戏并随机排序
    const combinedGames = [...slotsGamesData, ...casinoGamesData, ...fishingGamesData];
    const shuffledGames = combinedGames.sort(() => 0.5 - Math.random());
    
    // 使用 store 设置数据
    setGames({
      allGames: shuffledGames,
      popularGames: shuffledGames.slice(0, 18), // 增加到18个游戏
      slotsGames: shuffledGames.slice(18, 33),
      liveCasinoGames: shuffledGames.slice(33, 48),
      tournamentGames: shuffledGames.slice(48, 80),
    });
    
    setDataLoaded(true);
    setLoading(false);
  }, [isDataLoaded, setGames, setDataLoaded, setLoading]);
  
  const bannerImages = [
    '/images/header/img/Monday.webp',
    '/images/header/img/Thursday.webp',
    '/images/header/img/Wednesday.webp',
    '/images/header/img/Friday.webp',
    '/images/header/img/Saturday.webp',
    '/images/header/img/Sunday.webp',
    '/images/header/img/High-Roller.webp',
  ];

  // 模拟Recent Big Wins数据
  const recentBigWins = [
    {
      id: '1',
      username: 'LocoR',
      amount: '1,741,500',
      categoryLogo: '/images/category/slots.jpg',
      categoryName: 'Slots',
      timestamp: '9:06:40 PM',
      isVip: true
    },
    {
      id: '2',
      username: 'AK88888',
      amount: '2,345,600',
      categoryLogo: '/images/category/casino.jpg',
      categoryName: 'Casino',
      timestamp: '8:45:23 PM',
      isVip: true
    },
    {
      id: '3',
      username: 'Hidden',
      amount: '987,450',
      categoryLogo: '/images/category/perya.jpg',
      categoryName: 'Perya',
      timestamp: '8:32:15 PM',
      isVip: true
    },
    {
      id: '4',
      username: 'Player123',
      amount: '1,234,567',
      categoryLogo: '/images/category/bingo.jpg',
      categoryName: 'Bingo',
      timestamp: '8:15:42 PM',
      isVip: true
    },
    {
      id: '5',
      username: 'LuckyGamer',
      amount: '3,456,789',
      categoryLogo: '/images/category/poker.jpg',
      categoryName: 'Poker',
      timestamp: '8:03:18 PM',
      isVip: true
    }
  ];

  // 获取体育赛事游戏数据
  const sportsGames = getGamesByCategory('sports');

  // 显示加载状态
  if (isLoading && !isDataLoaded) {
    return (
      <main className="min-h-screen bg-white pb-20">
        <div className="w-full max-w-[430px] mx-auto">
          <div className="pt-14">
            <HeaderCarousel />
          </div>
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
              <p className="mt-2 text-gray-600">Loading games...</p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white pb-20">
      <div className="w-full max-w-[430px] mx-auto">
        <div className="pt-14">
          <HeaderCarousel />
        </div>

        <div className="relative z-10 mt-4 mb-4">
          <GameCategories currentCategory="Popular" />
        </div>

        <RecentlyPlaySection />

        <PopularGamesSection 
          games={popularGames} 
          title="Popular Games" 
        />

        <HorizontalGameSection
          title="Slot Games"
          games={slotsGames}
          cardSize="normal"
          cardAspectRatio="aspect-[3/4]"
          showViewAll
          viewAllHref="/casino"
        />

        <HorizontalGameSection
          title="Live Casino"
          games={liveCasinoGames}
          cardSize="normal"
          cardAspectRatio="aspect-[3/4]"
          showViewAll
          viewAllHref="/casino"
        />

        <TournamentSection
          variant="carousel"
          banners={Array.from({ length: 4 }).map((_, idx) => ({
            background: bannerImages[idx % bannerImages.length],
            name: `High Roller ${idx + 1}`,
            endTime: new Date(Date.now() + (idx + 2) * 86400000),
            rank: 10,
            reward: '5,000 PHP',
            topN: 10,
            status: 'Active',
          }))}
          groups={[
            tournamentGames.slice(0, 6),
            tournamentGames.slice(6, 14),
            tournamentGames.slice(14, 26),
            tournamentGames.slice(26, 42),
          ]}
        />

        <HorizontalGameSection
          title="Hot Sports Events"
          games={sportsGames}
          cardSize="normal"
          cardAspectRatio="aspect-[3/4]"
          showViewAll={false}
        />

        <LatestBetsSection />
      </div>
    </main>
  );
}
