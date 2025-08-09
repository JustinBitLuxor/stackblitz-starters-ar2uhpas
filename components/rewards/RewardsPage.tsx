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

export default function RewardsPage() {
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
  
  const filtered = missions.filter(m => m.type === tab);
  const doubleSweep = lastClaimAmount >= 1000;

  return (
    <div className="mx-auto w-full max-w-[420px]">
      {/* 吸顶玻璃头部 - 增强质感 */}
      <div 
        className="sticky top-0 z-30 px-4 pb-3 pt-4"
        style={{
          background: 'rgba(255,255,255,.06)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255,255,255,.08)',
          boxShadow: '0 8px 32px rgba(0,0,0,.12)'
        }}
      >
        <div className="flex items-end justify-between">
          <div>
            <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider">
              {t('rewards.title', { default: 'Total Rewards' })}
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
                  className={`${
                    doubleSweep ? '' : 'text-white'
                  } text-[32px] font-extrabold`}
                  style={{ 
                    fontWeight: 800,
                    textShadow: doubleSweep ? 'none' : '0 0 20px rgba(255,255,255,.3)' 
                  }}
                />
              </motion.span>
              <ShineSweep tick={shineTick} doubleSweep={doubleSweep} />
            </div>
            {error && (
              <div className="mt-2 flex items-center gap-2 text-xs text-red-400">
                <span>{error}</span>
                <button 
                  onClick={() => useRewardsStore.getState().load()} 
                  className="rounded-full bg-red-500/20 px-3 py-1 text-white hover:bg-red-500/30 transition-colors border border-red-500/30"
                >
                  {t('rewards.retry', { default: 'Retry' })}
                </button>
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            <motion.button 
              onClick={() => setOpenRules(true)} 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full px-4 py-2 text-xs font-semibold text-zinc-100 transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,.08)',
                border: '1px solid rgba(255,255,255,.12)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,.1)'
              }}
            >
              Rules
            </motion.button>
            <motion.button 
              className="btn-cta rounded-full px-5 py-2 text-sm font-extrabold text-white"
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
            >
              {t('rewards.withdraw', { default: 'Withdraw' })}
            </motion.button>
          </div>
        </div>
      </div>

      {/* 胶囊 Tabs */}
      <Tabs />

              {/* 主内容区域 - 增强间距 */}
      <div className="space-y-4 px-4 pb-32 pt-4">
        {/* 活动Banner */}
        {tab === 'event' && filtered.length > 0 && filtered[0].expiresAt && (
          <EventBanner title="Hot Event" endsAt={filtered[0].expiresAt!} />
        )}
        
        {/* 任务列表 */}
        {loading ? (
          <SkeletonList />
        ) : (
          <div className="space-y-3">
            {filtered.map((m, index) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
              >
                <MissionCard m={m} />
              </motion.div>
            ))}
            {!filtered.length && (
              <div className="card p-6 text-center">
                <div className="text-zinc-400 text-sm">
                  {t('rewards.noMissions', { default: 'No missions available' })}
                </div>
              </div>
            )}
          </div>
        )}
        
        {/* Cashback 和 Invite 面板 */}
        {!loading && tab !== 'event' && (
          <>
            <CashbackPanel meta={cashback} />
            <InvitePanel />
          </>
        )}
      </div>

      {/* 全局动效层 */}
      <CoinFlyOverlay 
        coins={flyCoins} 
        onDone={(id) => useRewardsStore.getState().removeCoin(id)} 
      />
      <SparkOverlay />
      <ToastStack />
      <RulesModal 
        open={openRules} 
        onClose={() => setOpenRules(false)} 
      />
    </div>
  );
}

