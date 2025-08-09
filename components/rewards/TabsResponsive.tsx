'use client';
import React, { useRef } from 'react';
import clsx from 'clsx';
import { motion } from 'framer-motion';
import { useRewardsStore } from '@/stores/rewardsStore';
import { useTranslations } from 'next-intl';

export default function TabsResponsive() {
  const t = useTranslations();
  const tab = useRewardsStore(s => s.tab);
  const setTab = useRewardsStore(s => s.setTab);
  const missions = useRewardsStore(s => s.missions);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  
  // 计算待领取数量
  const pendingCounts = {
    daily: missions.filter(m => m.type === 'daily' && m.status === 'claim').length,
    weekly: missions.filter(m => m.type === 'weekly' && m.status === 'claim').length,
    event: missions.filter(m => m.type === 'event' && m.status === 'claim').length,
  };
  const totalPending = Object.values(pendingCounts).reduce((a, b) => a + b, 0);

  const tabs = [
    { 
      key: 'daily', 
      label: t('rewards.tabs.daily', { default: 'Daily' }),
      count: pendingCounts.daily
    },
    { 
      key: 'weekly', 
      label: t('rewards.tabs.weekly', { default: 'Weekly' }),
      count: pendingCounts.weekly
    },
    { 
      key: 'event', 
      label: t('rewards.tabs.event', { default: 'Event' }),
      count: pendingCounts.event
    },
  ] as const;

  const handleClaimAll = () => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (navigator?.vibrate) navigator.vibrate(20);
    useRewardsStore.getState().claimAll(rect);
  };

  return (
    <div className="px-3 sm:px-4 py-2 sm:py-3">
      <div className="flex items-center justify-between gap-2 sm:gap-3">
        
        {/* 标签组 - 小屏幕优化 */}
        <div className="flex-1 min-w-0">
          <div className="relative flex rounded-xl sm:rounded-2xl bg-white/[0.04] p-0.5 sm:p-1 border border-white/8">
            {tabs.map((tabItem) => {
              const active = tab === tabItem.key;
              
              return (
                <button 
                  key={tabItem.key} 
                  onClick={() => setTab(tabItem.key)}
                  className={clsx(
                    'relative flex-1 flex items-center justify-center gap-1 rounded-lg sm:rounded-xl px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold transition-all duration-200',
                    active 
                      ? 'text-white' 
                      : 'text-zinc-400 hover:text-zinc-200'
                  )}
                >
                  {/* 背景高亮 */}
                  {active && (
                    <motion.div
                      layoutId="tab-background"
                      className="absolute inset-0 rounded-lg sm:rounded-xl pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  
                  {/* 内容 - 小屏幕优化 */}
                  <span className="relative z-10 truncate">{tabItem.label}</span>
                  
                  {/* 待领取数量徽章 - 小屏幕优化 */}
                  {tabItem.count > 0 && (
                    <span className="relative z-10 ml-0.5 sm:ml-1 flex h-4 sm:h-5 min-w-[16px] sm:min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 sm:px-1.5 text-[10px] sm:text-xs font-bold text-white">
                      {tabItem.count > 9 ? '9+' : tabItem.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Claim All 按钮 - 小屏幕优化 */}
        <div className="relative shrink-0">
          <button
            ref={btnRef}
            onClick={handleClaimAll}
            disabled={totalPending === 0}
            className={clsx(
              'btn-cta relative rounded-xl sm:rounded-2xl px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold transition-all duration-200',
              totalPending === 0 
                ? 'opacity-50 cursor-not-allowed' 
                : 'hover:brightness-110 hover:scale-105 active:scale-95'
            )}
          >
            <span className="relative z-10">
              <span className="hidden sm:inline">{t('rewards.claimAll', { default: 'Claim All' })}</span>
              <span className="sm:hidden">Claim</span>
            </span>
            
            {/* 光晕效果 */}
            {totalPending > 0 && (
              <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-r from-[var(--cta-from)] to-[var(--cta-to)] opacity-20 blur-lg" />
            )}
          </button>
          
          {/* 总待领取数量徽章 - 小屏幕优化 */}
          {totalPending > 0 && (
            <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 sm:-top-2 -right-1 sm:-right-2 flex h-5 sm:h-6 min-w-[20px] sm:min-w-[24px] items-center justify-center rounded-full bg-red-500 px-1 sm:px-2 text-[10px] sm:text-xs font-bold text-white border-2 border-[var(--bg)]"
            >
              {totalPending > 99 ? '99+' : totalPending}
            </motion.span>
          )}
        </div>
      </div>
    </div>
  );
}
