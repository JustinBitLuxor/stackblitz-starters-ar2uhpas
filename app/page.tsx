// app/page.tsx
'use client';

import HeroBanner from '@/components/HeroBanner';
import LuckyMission from '@/components/home/LuckyMission';
import GameSectionSlider from '@/components/home/GameSectionSlider';

export default function HomePage() {
  return (
    <main className="w-full max-w-[390px] mx-auto bg-[#f9fafb]">
      {/* 顶部轮播图 */}
      <HeroBanner />

      {/* 活动中心：签到、转盘、VIP 等 */}
      <LuckyMission />

      {/* 游戏推荐滑动区 */}
      <GameSectionSlider
        title="Popular Games"
        category="popular"
      />
      <GameSectionSlider
        title="Live Casino"
        category="live-casino"
      />
      <GameSectionSlider
        title="Slot Games"
        category="slots"
      />
    </main>
  );
}
