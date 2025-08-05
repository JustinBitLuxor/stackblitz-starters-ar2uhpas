"use client";
import { useTranslation } from 'next-i18next';
import { useSearchParams } from 'next/navigation';
import HeaderCarousel from '../home/HeaderCarousel';
import GameCategories from '../home/GameCategories';
import SearchBar from '../home/SearchBar';
import { useState, useEffect } from 'react';
import { useCategoryStore } from '@/stores/categoryStore';
import { getGamesByCategory } from '@/utils/gameData';
import { useTheme } from '@/theme/ThemeProvider';

export default function HomePageClient() {
  const { theme } = useTheme();
  const { t } = useTranslation('common');
  const searchParams = useSearchParams();
  const { setActiveCategory } = useCategoryStore();

  // 从 URL 参数获取当前分类，默认为 Slots
  const currentCategory = searchParams.get('category') || 'Slots';

  // 使用真实的游戏数据
  const [allGames, setAllGames] = useState<any[]>([]);

  // 加载游戏数据
  useEffect(() => {
    // 从 slots 分类获取游戏数据作为首页展示
    const slotsGames = getGamesByCategory('slots');
    const casinoGames = getGamesByCategory('casino');
    const fishingGames = getGamesByCategory('fishing');
    
    // 合并不同分类的游戏，确保首页有足够的游戏展示
    const combinedGames = [
      ...slotsGames.slice(0, 8), // 取前8个 slots 游戏
      ...casinoGames.slice(0, 4), // 取前4个 casino 游戏
      ...fishingGames.slice(0, 4), // 取前4个 fishing 游戏
    ];
    
    setAllGames(combinedGames);
  }, []);

  // 保持原有分组逻辑
  const shuffledGames = allGames;
  const popularGames = shuffledGames.slice(0, 6);
  const slotsGames = shuffledGames.slice(1, 6);
  const liveCasinoGames = shuffledGames.slice(2, 7);
  const tournamentGames = shuffledGames.slice(4, 9);

  useEffect(() => {
    setActiveCategory(currentCategory);
  }, [currentCategory, setActiveCategory]);

  return (
    <main className="min-h-screen bg-white pb-20">
      <div className="w-full max-w-[430px] mx-auto">
        <div className="pt-14">
          <HeaderCarousel />
        </div>
        <SearchBar />
        <GameCategories currentCategory={currentCategory} />
        {/* Popular Games - Masonry 布局 */}
        {/* <section className="mb-4">
          <PopularGamesGrid games={popularGames} />
        </section> */}
        {/* Slot Games - 单列布局 */}
        {/* <section className="mb-4">
          <SlotsGamesGrid games={slotsGames} />
        </section> */}
        {/* Live Casino - 单列布局 */}
        {/* <section className="mb-4">
          <LiveCasinoGrid games={liveCasinoGames} />
        </section> */}
        {/* Tournament - 横向轮播 */}
        {/* <section className="mb-6">
          <div className="flex items-center justify-between mb-4 px-4">
            <h2 className="text-xl font-bold text-gray-900">{t('menu.tournament') || 'Tournament'}</h2>
            <button 
              className="text-sm font-medium transition-colors"
              style={{ color: 'var(--theme-primary)' }}
            >
              {t('misc.viewAll') || 'View All'}
            </button>
          </div>
          <TournamentCarousel
            groups={Array.from({ length: 2 }).map((_, idx) => ({
              games: tournamentGames.slice(idx * 3, idx * 3 + 3),
            }))}
          />
        </section> */}
      </div>
    </main>
  );
} 