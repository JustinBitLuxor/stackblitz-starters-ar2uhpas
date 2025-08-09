'use client';
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import TabsResponsive from './TabsResponsive';
import MissionCardResponsive from './MissionCardResponsive';
import CashbackPanel from './CashbackPanel';
import InvitePanel from './InvitePanel';
import EventBanner from './EventBanner';
import CoinFlyOverlay from './CoinFlyOverlay';
import ToastStack from './ToastStack';
import SparkOverlay from './SparkOverlay';
import NumberTicker from './NumberTicker';
import ShineSweep from './ShineSweep';
import RulesModal from './RulesModal';
import { useRewardsStore } from '@/stores/rewardsStore';
import { SkeletonList } from './Skeleton';
import { useTranslations } from 'next-intl';

export default function RewardsPageResponsive() {
  const t = useTranslations();
  const { tab, missions, cashback, flyCoins, loading, error, shineTick, lastClaimAmount } = useRewardsStore();
  const [openRules, setOpenRules] = useState(false);
  
  useEffect(() => {
    useRewardsStore.getState().load();
  }, []);
  
  const summaryRef = useRef<HTMLDivElement | null>(null);
  const setSummaryEl = useRewardsStore(s => s.setSummaryEl);
  
  useEffect(() => {
    if (summaryRef.current) setSummaryEl(summaryRef.current);
  }, [setSummaryEl]);
  
  const filtered = missions.filter(m => m && m.type === tab);
  const doubleSweep = lastClaimAmount >= 1000;

  return (
    <div className="relative min-h-screen">
      {/* 主要内容容器 - 响应式优化 */}
      <div className="mx-auto max-w-[420px] relative">
        
        {/* 总收益展示区 - 小屏幕优化 */}
        <section className="px-3 sm:px-4 pt-4 sm:pt-6 pb-3 sm:pb-4">
          <div className="relative">
            {/* 背景装饰 - 小屏幕减少圆角 */}
            <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-br from-white/[0.02] to-transparent border border-white/5" />
            
            {/* 内容 - 紧凑布局 */}
            <div className="relative p-4 sm:p-6">
              <div className="text-center space-y-2 sm:space-y-3">
                <div className="text-[10px] sm:text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  {t('rewards.totalEarnings', { default: 'Total Earnings' })}
                </div>
                
                <div className="relative inline-block" ref={summaryRef}>
                  <motion.div
                    key={shineTick}
                    initial={{ scale: 1 }}
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                    className={`relative ${
                      doubleSweep 
                        ? 'animate-sweep-twice bg-gradient-to-r from-yellow-300 via-white to-yellow-300 bg-[length:200%_100%] bg-clip-text text-transparent' 
                        : ''
                    }`}
                  >
                    <NumberTicker 
                      value={useRewardsStore.getState().totalEarned}
                      className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold ${
                        doubleSweep ? '' : 'text-white'
                      }`} 
                    />
                  </motion.div>
                  <ShineSweep tick={shineTick} doubleSweep={doubleSweep} />
                </div>
                
                {error && (
                  <div className="text-[10px] sm:text-xs text-red-400 bg-red-500/10 px-2 sm:px-3 py-1 rounded-full border border-red-500/20">
                    {error}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 导航标签区 - 响应式粘性定位 */}
        <div className="sticky top-12 sm:top-14 z-20 bg-[var(--bg)] bg-opacity-80 backdrop-blur-xl border-b border-white/5">
          <TabsResponsive />
        </div>

        {/* 主内容区域 - 优化间距 */}
        <main className="relative">
          {/* 内容容器 */}
          <div className="px-3 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-6">
            
            {/* Event Banner - 条件渲染 */}
            {tab === 'event' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <EventBanner />
              </motion.div>
            )}
            
            {/* 任务列表区域 */}
            <section className="space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between px-1 sm:px-2">
                <h2 className="text-base sm:text-lg font-bold text-white">
                  {t(`rewards.tabs.${tab}`, { default: tab.charAt(0).toUpperCase() + tab.slice(1) })} Tasks
                </h2>
                <div className="text-xs sm:text-sm text-zinc-400">
                  {filtered.length} {filtered.length === 1 ? 'task' : 'tasks'}
                </div>
              </div>
              
              {loading ? (
                <SkeletonList count={6} />
              ) : (
                <div className="space-y-2 sm:space-y-3">
                  {filtered.map((mission, index) => (
                    <motion.div
                      key={mission.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.3 }}
                    >
                      <MissionCardResponsive mission={mission} index={index} />
                    </motion.div>
                  ))}
                  
                  {filtered.length === 0 && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="card p-6 sm:p-8 text-center"
                    >
                      <div className="space-y-2">
                        <div className="text-3xl sm:text-4xl">🎯</div>
                        <div className="text-zinc-400 text-xs sm:text-sm">
                          {t('rewards.noMissions', { default: 'No missions available' })}
                        </div>
                        <div className="text-[10px] sm:text-xs text-zinc-500">
                          Check back later for new opportunities!
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </section>

            {/* 底部功能面板 */}
            <section className="space-y-3 sm:space-y-4">
              <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-3 sm:space-y-4"
              >
                <CashbackPanel meta={cashback} />
                <InvitePanel />
              </motion.div>
            </section>
            
            {/* 底部安全间距 */}
            <div className="h-4 sm:h-6" />
          </div>
        </main>
      </div>

      {/* 全局动画层 - 保持在顶层 */}
      <CoinFlyOverlay coins={flyCoins} />
      <SparkOverlay />
      <ToastStack />
      
      {/* 规则模态框 */}
      <RulesModal open={openRules} onClose={() => setOpenRules(false)} />
    </div>
  );
}
