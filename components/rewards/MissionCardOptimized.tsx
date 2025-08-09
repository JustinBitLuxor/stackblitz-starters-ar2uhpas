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

interface MissionCardOptimizedProps {
  mission: Mission;
  index?: number;
}

export default function MissionCardOptimized({ mission: m, index = 0 }: MissionCardOptimizedProps) {
  const t = useTranslations();
  const updateMission = useRewardsStore(s => s.updateMission);
  
  // 安全检查
  if (!m) return null;
  
  // 计算剩余时间
  const timeLeft = useMemo(() => {
    if (!m?.expiresAt) return null;
    const diff = dayjs(m.expiresAt).diff(dayjs(), 'second');
    if (diff <= 0) return 'Ended';
    
    const days = Math.floor(diff / 86400);
    const hours = Math.floor((diff % 86400) / 3600);
    const minutes = Math.floor((diff % 3600) / 60);
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  }, [m?.expiresAt]);

  // 进度百分比
  const progressPct = Math.min(100, (m.progress / m.target) * 100);
  const isCompleted = m.status === 'completed';
  const canClaim = m.status === 'claim';
  const isInProgress = m.status === 'in_progress';

  // 处理操作按钮点击
  const handleAction = () => {
    const rect = document.querySelector(`[data-mission="${m.id}"]`)?.getBoundingClientRect();
    
    switch (m.status) {
      case 'start':
        updateMission(m.id, { status: 'in_progress' });
        break;
      case 'claim':
        useRewardsStore.getState().claimMission(m.id, rect);
        break;
      default:
        break;
    }
  };

  // 动作按钮配置
  const getActionButton = () => {
    switch (m.status) {
      case 'start':
        return (
          <button
            onClick={handleAction}
            className="rounded-xl bg-gradient-to-r from-[var(--pill-from)] to-[var(--pill-to)] px-4 py-2 text-sm font-bold text-white hover:brightness-110 transition-all duration-200 shadow-lg"
          >
            {t('rewards.start', { default: 'START' })}
          </button>
        );
      case 'in_progress':
        return (
          <div className="rounded-xl bg-white/5 px-4 py-2 text-sm font-medium text-zinc-400 border border-white/10">
            {t('rewards.inProgress', { default: 'IN PROGRESS' })}
          </div>
        );
      case 'claim':
        return (
          <motion.button
            onClick={handleAction}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-cta rounded-xl px-4 py-2 text-sm font-bold text-white shadow-lg"
            data-mission={m.id}
          >
            {t('rewards.claim', { default: 'CLAIM' })}
          </motion.button>
        );
      case 'completed':
        return (
          <div className="rounded-xl bg-green-500/20 px-4 py-2 text-sm font-medium text-green-400 border border-green-500/30">
            {t('rewards.completed', { default: 'COMPLETED' })}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className={clsx(
        'card group relative overflow-hidden transition-all duration-200',
        canClaim && 'ring-2 ring-[var(--pill-from)]/30 shadow-[0_0_20px_rgba(123,77,255,0.15)]',
        isCompleted && 'opacity-75'
      )}
    >
      {/* 背景装饰 */}
      {canClaim && (
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--pill-from)]/5 to-[var(--pill-to)]/5" />
      )}
      
      <div className="relative p-4">
        {/* 主要内容区域 */}
        <div className="flex items-start gap-4">
          
          {/* 图标区域 */}
          <div className={clsx(
            'relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-200',
            canClaim 
              ? 'bg-gradient-to-br from-[var(--pill-from)]/20 to-[var(--pill-to)]/20 ring-2 ring-[var(--pill-from)]/30' 
              : 'bg-white/8 ring-1 ring-white/10'
          )}>
            <RewardIcon 
              name={m.icon || 'gift'} 
              size={24} 
              className={clsx(
                'transition-all duration-200',
                canClaim ? 'drop-shadow-[0_0_8px_rgba(123,77,255,0.5)]' : ''
              )}
            />
            
            {/* 倍数标识 */}
            {m.multiplier && (
              <div className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-xs font-bold text-white">
                {m.multiplier}×
              </div>
            )}
          </div>

          {/* 内容区域 */}
          <div className="flex-1 min-w-0">
            
            {/* 标题和奖励 */}
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold text-white mb-1 line-clamp-1">
                  {m.title}
                </h3>
                <div className="flex items-center gap-2 text-sm text-zinc-400">
                  <span>{m.progress.toLocaleString()}</span>
                  <span>/</span>
                  <span>{m.target.toLocaleString()}</span>
                  {timeLeft && (
                    <>
                      <span>•</span>
                      <span className="text-orange-400">{timeLeft}</span>
                    </>
                  )}
                </div>
              </div>
              
              <div className="text-right shrink-0">
                <div className={clsx(
                  'text-lg font-extrabold',
                  canClaim ? 'text-[#FFB300]' : 'text-zinc-300'
                )} style={{ textShadow: canClaim ? '0 0 8px rgba(255,179,0,0.4)' : 'none' }}>
                  {m.rewardLabel}
                </div>
              </div>
            </div>

            {/* 进度条 */}
            <div className="mb-3">
              <ProgressBar 
                value={m.progress} 
                max={m.target}
                className="h-2"
              />
            </div>

            {/* 操作按钮 */}
            <div className="flex justify-end">
              {getActionButton()}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
