'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useVip } from '@/hooks/useVip';
import VipHeader from '@/components/vip/VipHeader';
import VipProgress from '@/components/vip/VipProgress';
import VipTiersSection from '@/components/vip/VipTiersSection';
import VipBenefits from '@/components/vip/VipBenefits';
import VipPerksSummary from '@/components/vip/VipPerksSummary';
import VipFaq from '@/components/vip/VipFaq';
import VipJoinCta from '@/components/vip/VipJoinCta';
import VipRewardHistory from '@/components/vip/VipRewardHistory';
import VipLevelGrid from '@/components/vip/VipLevelGrid';
import VipTierOverview from '@/components/vip/VipTierOverview';
import VipOverview from '@/components/vip/VipOverview';
import { useTheme } from '@/theme/ThemeProvider';
import { vipTiers } from '@/lib/vipConfig';
import { Trophy, Diamond, Gem, Crown, Shield, Wallet, Gift, Users, Award, Clock } from 'lucide-react';
import Image from 'next/image';

export default function VipClubPage() {
  const router = useRouter();
  const { theme } = useTheme();
  const { user, isLoggedIn, isLoading } = useVip();

  // 监听localStorage变化，强制刷新页面
  useEffect(() => {
    const handleStorageChange = () => {
      window.location.reload();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // 关闭按钮处理函数
  const handleClose = () => {
    router.back();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Banner区域 - 图片背景 + 渐变蒙层 */}
      <div className="relative h-64 bg-cover bg-center bg-no-repeat overflow-hidden" style={{ backgroundImage: 'url(/images/header/img/High-Roller.webp)', backgroundSize: 'cover', backgroundPosition: 'center center' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/80 to-pink-600/80"></div>
        
        {/* 顶部导航区域 - 关闭按钮 */}
        <div className="absolute top-0 right-0 z-20 p-3">
          <button 
            onClick={handleClose}
            className="w-8 h-8 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center text-xl font-bold text-white shadow transition backdrop-blur-sm active:scale-95"
          >
            ×
          </button>
        </div>
        
        {/* VIP Club 内容 - 紧贴顶部导航下方 */}
        <div className="relative z-10 px-6 pt-16 pb-6 text-white">
          <div className="max-w-[430px] mx-auto">
            {/* VIP标题 */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="absolute inset-0 bg-yellow-400 rounded-full blur-md animate-pulse opacity-60"></div>
                <Image 
                  src="/images/vip/king.png" 
                  alt="King" 
                  width={32} 
                  height={32} 
                  className="w-8 h-8 relative z-10 animate-bounce hover:scale-110 transition-transform duration-300 drop-shadow-lg" 
                />
                <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur-sm animate-ping opacity-30"></div>
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent animate-pulse">
                VIP CLUB
              </span>
            </div>

            {/* 副标题 */}
            <p className="text-sm mt-1 opacity-90">
              Unlock exclusive rewards and perks
            </p>

            {/* Join VIP Club 按钮 */}
            <button className="mt-6 px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-full text-white font-semibold shadow-lg hover:scale-105 transition flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 21h14"></path>
              </svg>
              Join VIP Club
            </button>
          </div>
        </div>
      </div>

      {/* 白色内容区域 - 顶部圆角覆盖 */}
      <div className="bg-white rounded-t-[22px] -mt-6 relative z-20 min-h-screen">
        <div className="max-w-[430px] mx-auto px-4 py-6">
          {/* VIP Overview - 滑动轮播 */}
          <VipOverview />

          {/* VIP体系结构展示 - 仅未登录用户显示 */}
          {!isLoggedIn && (
            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">VIP Tier System</h2>
              <div className="space-y-3">
                {vipTiers.map((tier, index) => (
                  <div key={tier.name} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm ${getTierColor(tier.name)}`}>
                          {getTierIcon(tier.name)}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{tier.name}</p>
                          <p className="text-xs text-gray-500">{tier.xpRequired.toLocaleString()} XP</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-purple-600">
                          {Math.min(...Object.values(tier.cashback)).toFixed(2)}-{Math.max(...Object.values(tier.cashback)).toFixed(2)}%
                        </p>
                        <p className="text-xs text-gray-500">Cashback</p>
                      </div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>Bonus: ₱{tier.levelBonus.toLocaleString()}</span>
                      {tier.weeklyLossRank && <span className="text-purple-600">★ Weekly Rank</span>}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 核心福利展示 - 仅未登录用户显示 */}
          {!isLoggedIn && (
            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Key Benefits</h2>
              <div className="space-y-4">
                <Pitch icon={<Wallet className="w-5 h-5" />}
                       title="Daily Cashback" desc="Up to 1.40% on all games" />
                <Pitch icon={<Gift className="w-5 h-5" />}
                       title="Level-Up Bonus" desc="₱150 – ₱60,000 instant cash" />
                <Pitch icon={<Users className="w-5 h-5" />}
                       title="Personal Manager" desc="24/7 Telegram support" />
                <Pitch icon={<Award className="w-5 h-5" />}
                       title="Weekly Loss Rank" desc="Top 50 get bonus rewards" />
                <Pitch icon={<Clock className="w-5 h-5" />}
                       title="Priority Withdrawal" desc="5-30 min fast lane" />
              </div>
            </section>
          )}

          {/* VIP等级网格 - 仅未登录用户显示 */}
          {!isLoggedIn && <VipLevelGrid />}

          {/* 用户进度 - 仅登录用户显示 */}
          {isLoggedIn && (
            <div className="mb-8">
              <VipProgress 
                currentLevel={String(user?.currentLevel || 1)}
                nextLevel={String((user?.currentLevel || 1) + 1)}
                currentAmount={user?.currentAmount || 0}
                requiredAmount={user?.requiredAmount || 1000}
              />
            </div>
          )}

          {/* VIP等级概览 - 仅登录用户显示 */}
          {isLoggedIn && <VipTierOverview />}

          {/* VIP特权摘要 - 仅登录用户显示 */}
          {isLoggedIn && (
            <VipPerksSummary 
              dailyRebate={0.5}
              weeklyRebate={2.0}
              levelGiftStatus="available"
            />
          )}

          {/* VIP奖励历史 - 仅登录用户显示 */}
          {isLoggedIn && <VipRewardHistory />}

          {/* VIP福利 - 所有用户显示 */}
          <VipBenefits />

          {/* VIP等级区域 */}
          <VipTiersSection className="mb-8" />

          {/* VIP加入号召 - 仅未登录用户显示 */}
          {!isLoggedIn && <VipJoinCta />}

          {/* VIP常见问题 - 所有用户显示 */}
          <VipFaq />
        </div>
      </div>
    </div>
  );
}

function getTierColor(tier: string): string {
  const colors = {
    Bronze: 'bg-amber-600',
    Silver: 'bg-gray-400',
    Gold: 'bg-yellow-500',
    Platinum: 'bg-blue-500',
    Diamond: 'bg-blue-600',
    Royal: 'bg-indigo-600',
    King: 'bg-[#B98CFF]',
  }
  return colors[tier as keyof typeof colors] || 'bg-gray-500'
}

function getTierIcon(tier: string): React.ReactElement {
  const icons = {
    Bronze: <Trophy className="w-4 h-4" />,
    Silver: <Trophy className="w-4 h-4" />,
    Gold: <span className="font-bold text-[10px]">G</span>,
    Platinum: <Diamond className="w-4 h-4" />,
    Diamond: <Gem className="w-4 h-4" />,
    Royal: <Crown className="w-4 h-4" />,
    King: <Shield className="w-4 h-4" />,
  }
  return icons[tier as keyof typeof icons] || <Trophy className="w-4 h-4" />
}

function Pitch({ icon, title, desc }: any) {
  return (
    <div className="flex gap-4">
      <div className="w-11 h-11 rounded-[14px] bg-purple-100
                      text-purple-600 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <p className="font-medium text-gray-900">{title}</p>
        <p className="text-[13px] text-gray-600">{desc}</p>
      </div>
    </div>
  )
}
