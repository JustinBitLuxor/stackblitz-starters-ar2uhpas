'use client';

import React, { useState, useEffect } from 'react';
import VipBanner from '@/components/vip/VipBanner';
import VipStats from '@/components/vip/VipStats';
import VipTierSwiper from '@/components/vip/VipTierSwiper';
import VipPerksTabs from '@/components/vip/VipPerksTabs';
import MissionCarousel from '@/components/vip/MissionCarousel';
import ChestBar from '@/components/vip/ChestBar';
import FaqAccordion from '@/components/vip/FaqAccordion';
import BottomCTA from '@/components/vip/BottomCTA';
import { useVip } from '@/hooks/useVip';

export default function VipPage() {
  const { user, isLoggedIn, isLoading, stats } = useVip();
  
  // 模拟数据 - 如果用户未登录则使用默认数据
  const currentXP = isLoggedIn ? (user?.currentAmount || 0) : 12_500;
  const nextChestXP = 15_000;
  const totalRewards = isLoggedIn ? (stats?.totalRewards || 0) : 17_200;
  const totalVolume = isLoggedIn ? (stats?.totalDeposits || 0) : 642_000;
  const currentTier = isLoggedIn ? (user?.currentLevel || 'Bronze') : 'Gold';

  // 监听localStorage变化，强制刷新页面
  useEffect(() => {
    const handleStorageChange = () => {
      window.location.reload();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#1A004C] to-black flex items-center justify-center">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-400 mx-auto"></div>
          <p className="mt-2 text-purple-200">Loading VIP Club...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#1A004C] to-black pb-20 text-white">
      {/* VIP Banner */}
      <VipBanner />
      
      {/* VIP Stats */}
      <VipStats
        totalRewards={totalRewards}
        totalBet={totalVolume}
        currentLevel={`${currentTier} LV${isLoggedIn ? (user?.currentLevel || 1) : 3}`}
      />
      
      {/* VIP Tier Swiper */}
      <VipTierSwiper currentXP={currentXP} />
      
      {/* VIP Perks Tabs */}
      <VipPerksTabs currentTier={currentTier as any} />

      {/* 任务 & 宝箱 */}
      <MissionCarousel />
      <ChestBar currentXP={currentXP} nextChestXP={nextChestXP} />

      {/* FAQ & CTA */}
      <FaqAccordion />
      <BottomCTA />
    </main>
  );
}
