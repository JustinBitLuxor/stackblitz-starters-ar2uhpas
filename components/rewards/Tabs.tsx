'use client';
import React, { useRef } from 'react';
import clsx from 'clsx';
import { motion } from 'framer-motion';
import { useRewardsStore } from '@/stores/rewardsStore';
import { useTranslations } from 'next-intl';

export default function Tabs() {
  const t = useTranslations();
  const tab = useRewardsStore(s => s.tab);
  const setTab = useRewardsStore(s => s.setTab);
  const missions = useRewardsStore(s => s.missions);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  
  // 计算当前 tab 下的未领取任务数量
  const pending = missions.filter(m => m.type === tab && m.status === 'claim').length;
  const totalPending = missions.filter(m => m.status === 'claim').length;

  const tabs = [
    { key: 'daily', label: t('rewards.tabs.daily', { default: 'Daily' }) },
    { key: 'weekly', label: t('rewards.tabs.weekly', { default: 'Weekly' }) },
    { key: 'event', label: t('rewards.tabs.event', { default: 'Event' }) },
  ] as const;

  const handleClaimAll = () => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (navigator?.vibrate) navigator.vibrate(20);
    useRewardsStore.getState().claimAll(rect);
  };

  return (
    <div className="sticky top-0 z-20 glass">
      <div className="mx-auto flex w-full max-w-[420px] items-center gap-3 px-4 pt-3">
        {/* 胶囊式 Tab 容器 - 增强质感 */}
        <div 
          className="relative flex rounded-full p-1.5"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,.08), rgba(255,255,255,.04))',
            border: '1px solid rgba(255,255,255,.12)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,.1), 0 8px 16px rgba(0,0,0,.15)'
          }}
        >
          {tabs.map((tabItem) => {
            const active = tab === tabItem.key;
            const tabPending = missions.filter(m => m.type === tabItem.key && m.status === 'claim').length;
            
            return (
              <button 
                key={tabItem.key} 
                onClick={() => setTab(tabItem.key)}
                className={clsx(
                  'relative z-[1] rounded-full px-4 py-2 text-sm font-bold transition-all duration-200',
                  active 
                    ? 'text-white' 
                    : 'text-zinc-300 hover:text-white hover:bg-white/5'
                )}
              >
                <span className="relative">
                  {tabItem.label}
                  {/* Tab 角标 - 增强可见性 */}
                  {tabPending > 0 && !active && (
                    <motion.span 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-2 h-2.5 w-2.5 rounded-full bg-red-500"
                      style={{
                        boxShadow: '0 0 8px rgba(239,68,68,.6), inset 0 1px 0 rgba(255,255,255,.2)'
                      }}
                    />
                  )}
                </span>
                {/* 活跃胶囊背景 - 增强发光 */}
                {active && (
                  <motion.span 
                    layoutId="tab-pill"
                    className="absolute inset-0 -z-[1] rounded-full pill"
                    style={{
                      boxShadow: 'var(--glow-pill), 0 4px 12px rgba(123,77,255,0.3), inset 0 1px 0 rgba(255,255,255,.15)'
                    }}
                    transition={{ 
                      type: 'spring', 
                      stiffness: 400, 
                      damping: 30,
                      duration: 0.4
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
        
        {/* Claim All 按钮 - 增强金色质感 */}
        <div className="ml-auto relative">
          <motion.button 
            ref={btnRef}
            onClick={handleClaimAll}
            disabled={totalPending === 0}
            whileHover={totalPending > 0 ? { scale: 1.05, y: -2 } : {}}
            whileTap={totalPending > 0 ? { scale: 0.95 } : {}}
            className={clsx(
              'btn-cta rounded-full px-4 py-2 text-xs font-extrabold transition-all duration-200',
              totalPending > 0
                ? 'opacity-100'
                : 'opacity-40 cursor-not-allowed'
            )}
          >
            {t('rewards.claimAll', { default: 'Claim All' })}
          </motion.button>
          
          {/* 未领取数量角标 - 增强可见性 */}
          {totalPending > 0 && (
            <motion.span 
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              className="absolute -top-2 -right-2 grid h-6 min-w-[24px] place-items-center rounded-full text-[11px] font-extrabold text-white"
              style={{
                background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                boxShadow: '0 0 12px rgba(239,68,68,.8), 0 4px 8px rgba(239,68,68,.4), inset 0 1px 0 rgba(255,255,255,.2)',
                border: '2px solid rgba(255,255,255,.15)'
              }}
            >
              {totalPending > 9 ? '9+' : totalPending}
            </motion.span>
          )}
        </div>
      </div>
      
      {/* 底部分割线 */}
      <div className="mt-3 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}

