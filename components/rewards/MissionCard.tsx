'use client';
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import dayjs from 'dayjs';
import ProgressBar from './ProgressBar';
import RewardIcon from './RewardIcon';
import { useRewardsStore } from '@/stores/rewardsStore';
import type { Mission } from '@/types/rewards';
import { useTranslations } from 'next-intl';

export default function MissionCard({ m }: { m: Mission }) {
  const t = useTranslations();
  const updateMission = useRewardsStore(s => s.updateMission);
  
  // 安全检查：确保 mission 对象存在
  if (!m) {
    return null;
  }
  
  // 计算剩余时间
  const timeLeft = useMemo(() => {
    if (!m?.expiresAt) return null;
    const diff = dayjs(m.expiresAt).diff(dayjs(), 'second');
    if (diff <= 0) return 'Ended';
    
    const days = Math.floor(diff / 86400);
    const hours = Math.floor((diff % 86400) / 3600);
    const minutes = Math.floor((diff % 3600) / 60);
    
    if (days > 0) return `${days}d ${hours}h ${minutes}m`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  }, [m.expiresAt]);

  // 动作按钮渲染
  const actionBtn = (() => {
    const baseClasses = 'rounded-full px-4 py-2 text-xs font-bold shadow-lg transition-all duration-200 border border-white/10';
    
    switch (m.status) {
      case 'start':
        return (
          <button 
            className={clsx(baseClasses, 'text-white font-bold')}
            style={{
              background: 'linear-gradient(135deg, #7B4DFF, #9D6BFF)',
              boxShadow: '0 4px 12px rgba(123,77,255,.3), inset 0 1px 0 rgba(255,255,255,.1)'
            }}
            onClick={() => updateMission(m.id, { status: 'in_progress' })}
          >
            {t('rewards.start', { default: 'START' })}
          </button>
        );
        
      case 'in_progress':
        return (
          <button 
            className={clsx(baseClasses, 'bg-white/8 text-zinc-300 ring-1 ring-white/10 cursor-not-allowed font-semibold')}
            disabled
          >
            {t('rewards.inProgress', { default: 'IN PROGRESS' })}
          </button>
        );
        
      case 'claim':
        return (
          <motion.button 
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05, y: -2 }}
            className={clsx(baseClasses, 'text-white font-bold pill')}
            onClick={(e) => {
              const rect = (e.currentTarget as HTMLButtonElement).getBoundingClientRect();
              if (navigator?.vibrate) navigator.vibrate(15);
              useRewardsStore.getState().claimMission(m.id, rect);
            }}
          >
            {t('rewards.claim', { default: 'CLAIM' })}
          </motion.button>
        );
        
      case 'completed':
        return (
          <button 
            className={clsx(baseClasses, 'bg-white/5 text-zinc-500 cursor-not-allowed font-medium')}
            disabled
          >
            {t('rewards.completed', { default: 'COMPLETED' })}
          </button>
        );
        
      default:
        return null;
    }
  })();

  return (
    <motion.div 
      layout
      className="card p-4 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300"
      whileHover={{ y: -3, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <div className="flex items-center gap-4">
        {/* 任务图标 - 增强发光 */}
        <div className="relative">
          <div 
            className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,.12), rgba(255,255,255,.06))',
              boxShadow: '0 8px 16px rgba(0,0,0,.2), inset 0 1px 0 rgba(255,255,255,.1)'
            }}
          >
            <RewardIcon name={m.icon || 'gift'} size={28} />
          </div>
          {/* 图标外发光 */}
          <div 
            className="absolute inset-0 rounded-2xl opacity-60"
            style={{
              background: 'radial-gradient(circle, rgba(123,77,255,0.15) 0%, transparent 70%)',
              filter: 'blur(8px)'
            }}
          />
        </div>
        
        {/* 任务信息 */}
        <div className="flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <p className="text-[16px] font-bold text-white leading-tight" style={{ fontWeight: 700 }}>
                {m.title}
              </p>
              <div className="mt-1.5 text-sm text-zinc-400 font-medium">
                {m.progress.toLocaleString()} / {m.target.toLocaleString()}
              </div>
            </div>
            
            {/* 奖励信息 - 增强金色 */}
            <div className="shrink-0 text-right">
              <div className="flex items-center gap-2">
                <span 
                  className="text-[14px] font-extrabold text-[#FFB300]" 
                  style={{ 
                    textShadow: '0 0 8px rgba(255,179,0,.6), 0 0 16px rgba(255,179,0,.3)',
                    fontWeight: 800
                  }}
                >
                  {m.rewardLabel}
                </span>
                {m.multiplier && (
                  <span 
                    className="rounded-full px-2 py-1 text-[10px] font-extrabold text-white"
                    style={{
                      background: 'linear-gradient(135deg, #FFB300, #FF8A00)',
                      boxShadow: '0 2px 8px rgba(255,179,0,.4), inset 0 1px 0 rgba(255,255,255,.2)'
                    }}
                  >
                    x{m.multiplier}
                  </span>
                )}
              </div>
              {timeLeft && (
                <div className="text-[11px] text-zinc-400 mt-1 font-medium">
                  Ends in {timeLeft}
                </div>
              )}
            </div>
          </div>
          
          {/* 进度条 - 使用粗版本 */}
          <div className="mt-4">
            <ProgressBar value={m.progress} max={m.target} />
          </div>
        </div>
      </div>
      
      {/* 操作按钮 */}
      <div className="mt-5 flex justify-end">
        {actionBtn}
      </div>
    </motion.div>
  );
}

