'use client';
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Tabs from './Tabs';
import MissionCard from './MissionCard';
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

export default function RewardsPageNew() {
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
    <div className="mx-auto w-full max-w-[420px]">
      {/* 总收益显示区域 - 在AppShell Header下方 */}
      <div className="px-4 pt-4 pb-2">
        <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider">
          {t('rewards.totalEarnings', { default: 'Total Earnings' })}
        </div>
        <div className="relative inline-block mt-1" ref={summaryRef}>
          <motion.span 
            key={shineTick} 
            initial={{ scale: 1 }} 
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 0.35, times: [0, 0.5, 1], ease: [0.2, 0.8, 0.2, 1] }}
            className={`relative z-[1] inline-block ${
              doubleSweep 
                ? 'animate-sweep-twice bg-gradient-to-r from-yellow-300 via-white to-yellow-300 bg-[length:220%_100%] bg-clip-text text-transparent' 
                : ''
            }`}
          >
            <NumberTicker 
              value={useRewardsStore.getState().totalEarned}
              className={`text-[28px] font-extrabold ${
                doubleSweep ? '' : 'text-white'
              }`} 
            />
          </motion.span>
          <ShineSweep tick={shineTick} doubleSweep={doubleSweep} />
        </div>
        {error && (
          <div className="mt-2 text-xs text-red-400 font-medium">
            {error}
          </div>
        )}
      </div>

      {/* 粘性标签页 - 在AppShell内部 */}
      <div className="sticky top-14 z-20">
        <Tabs />
      </div>

      {/* 主要内容区域 */}
      <div className="space-y-4 px-4 pb-6">
        {/* Event Banner */}
        {tab === 'event' && <EventBanner />}
        
        {/* 任务列表 */}
        {loading ? (
          <SkeletonList count={6} />
        ) : (
          <div className="space-y-3">
            {filtered.map(mission => (
              <MissionCard key={mission.id} m={mission} />
            ))}
            {filtered.length === 0 && (
              <div className="card p-6 text-center">
                <div className="text-zinc-400 text-sm">
                  {t('rewards.noMissions', { default: 'No missions available' })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 底部面板 */}
        <div className="space-y-4 mt-6">
          <CashbackPanel meta={cashback} />
          <InvitePanel />
        </div>
      </div>

      {/* 全局动画层 */}
      <CoinFlyOverlay coins={flyCoins} />
      <SparkOverlay />
      <ToastStack />
      
      {/* 规则模态框 */}
      <RulesModal open={openRules} onClose={() => setOpenRules(false)} />
    </div>
  );
}
