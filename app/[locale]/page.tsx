'use client';
import React, { useEffect } from 'react';
import HeaderCarousel from '@/components/home/HeaderCarousel';
import GameCategories from '@/components/home/GameCategories';
import GameDataDashboard from '@/components/games/GameDataDashboard';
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

  // 页面初始化数据加载
  useEffect(() => {
    if (isDataLoaded) return;
    
    setLoading(true);
    
    try {
      // 获取各类游戏数据
      const slotsData = getGamesByCategory('slots');
      const casinoData = getGamesByCategory('casino');
      const fishingData = getGamesByCategory('fishing');
      const sportsData = getGamesByCategory('sports');
      
      // 合并所有游戏数据
      const combinedGames = [
        ...slotsData.slice(0, 20),
        ...casinoData.slice(0, 15), 
        ...fishingData.slice(0, 10),
        ...sportsData.slice(0, 5)
      ];
      
      // 设置游戏数据
      setGames({
        allGames: combinedGames,
        popularGames: combinedGames.slice(0, 12),
        slotsGames: slotsData.slice(0, 15),
        liveCasinoGames: casinoData.slice(0, 12),
        tournamentGames: combinedGames.slice(0, 20),
        sportsGames: sportsData.slice(0, 8)
      });
      
      setDataLoaded(true);
    } catch (error) {
      console.error('Failed to load homepage data:', error);
    } finally {
      setLoading(false);
    }
  }, [isDataLoaded, setGames, setDataLoaded, setLoading]);

  // Banner图片数据
  const bannerImages = [
    '/images/header/556f263a-ef1a-49ea-ab13-fb462e1a2ac7.webp',
    '/images/header/img/High-Roller.webp',
    '/images/header/img/Sunday.webp',
    '/images/header/img/Saturday.webp'
  ];

  // 体育游戏数据
  const sportsGames = [
    {
      id: 'sports-1',
      title: 'Football Betting',
      provider: 'SportsBook',
      image: '/games/sports/football.jpg',
      category: 'sports',
      isHot: true
    },
    {
      id: 'sports-2', 
      title: 'Basketball Betting',
      provider: 'SportsBook',
      image: '/games/sports/basketball.jpg',
      category: 'sports'
    },
    {
      id: 'sports-3',
      title: 'Tennis Betting', 
      provider: 'SportsBook',
      image: '/games/sports/tennis.jpg',
      category: 'sports'
    },
    {
      id: 'sports-4',
      title: 'Baseball Betting',
      provider: 'SportsBook', 
      image: '/games/sports/baseball.jpg',
      category: 'sports'
    }
  ];

  // 如果正在加载，显示骨架屏
  if (isLoading) {
    return (
      <main className="min-h-screen bg-white pb-20 pt-14">
        <div className="w-full max-w-[430px] mx-auto">
          <HeaderCarousel />

          <div className="relative z-10 mt-4 mb-4">
            <GameCategories currentCategory="Popular" />
          </div>

          {/* 加载骨架屏 */}
          <div className="px-4 space-y-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-gray-100 rounded-lg h-32 animate-pulse" />
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white pb-20 pt-14">
      <div className="w-full max-w-[430px] mx-auto">
        <HeaderCarousel />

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

        <GameDataDashboard />
      </div>
      
    </main>
  );
}