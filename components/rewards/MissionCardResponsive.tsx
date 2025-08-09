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

interface MissionCardResponsiveProps {
  mission: Mission;
  index?: number;
}

export default function MissionCardResponsive({ mission: m, index = 0 }: MissionCardResponsiveProps) {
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

  // 动作按钮配置 - 小屏幕优化
  const getActionButton = () => {
    const baseClasses = "rounded-lg sm:rounded-xl px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold transition-all duration-200 shadow-lg";
    
    switch (m.status) {
      case 'start':
        return (
          <button
            onClick={handleAction}
            className={clsx(baseClasses, "bg-gradient-to-r from-[var(--pill-from)] to-[var(--pill-to)] text-white hover:brightness-110")}
          >
            <span className="hidden sm:inline">{t('rewards.start', { default: 'START' })}</span>
            <span className="sm:hidden">GO</span>
          </button>
        );
      case 'in_progress':
        return (
          <div className={clsx(baseClasses, "bg-white/5 text-zinc-400 border border-white/10")}>
            <span className="hidden sm:inline">{t('rewards.inProgress', { default: 'IN PROGRESS' })}</span>
            <span className="sm:hidden">...</span>
          </div>
        );
      case 'claim':
        return (
          <motion.button
            onClick={handleAction}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={clsx("btn-cta", baseClasses)}
            data-mission={m.id}
          >
            {t('rewards.claim', { default: 'CLAIM' })}
          </motion.button>
        );
      case 'completed':
        return (
          <div className={clsx(baseClasses, "bg-green-500/20 text-green-400 border border-green-500/30")}>
            <span className="hidden sm:inline">{t('rewards.completed', { default: 'COMPLETED' })}</span>
            <span className="sm:hidden">✓</span>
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
        canClaim && 'ring-1 sm:ring-2 ring-[var(--pill-from)]/30 shadow-[0_0_20px_rgba(123,77,255,0.15)]',
        isCompleted && 'opacity-75'
      )}
    >
      {/* 背景装饰 */}
      {canClaim && (
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--pill-from)]/5 to-[var(--pill-to)]/5" />
      )}
      
      <div className="relative p-3 sm:p-4">
        {/* 主要内容区域 - 小屏幕优化布局 */}
        <div className="flex items-start gap-3 sm:gap-4">
          
          {/* 图标区域 - 小屏幕缩小 */}
          <div className={clsx(
            'relative flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-lg sm:rounded-xl transition-all duration-200',
            canClaim 
              ? 'bg-gradient-to-br from-[var(--pill-from)]/20 to-[var(--pill-to)]/20 ring-1 sm:ring-2 ring-[var(--pill-from)]/30' 
              : 'bg-white/8 ring-1 ring-white/10'
          )}>
            <RewardIcon 
              name={m.icon || 'gift'} 
              size={20} // 小屏幕使用更小的图标
              className={clsx(
                'sm:w-6 sm:h-6 transition-all duration-200',
                canClaim ? 'drop-shadow-[0_0_8px_rgba(123,77,255,0.5)]' : ''
              )}
            />
            
            {/* 倍数标识 - 小屏幕优化 */}
            {m.multiplier && (
              <div className="absolute -top-0.5 sm:-top-1 -right-0.5 sm:-right-1 flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-[10px] sm:text-xs font-bold text-white">
                {m.multiplier}×
              </div>
            )}
          </div>

          {/* 内容区域 */}
          <div className="flex-1 min-w-0">
            
            {/* 标题和奖励 - 小屏幕垂直布局 */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-3 mb-2">
              <div className="flex-1 min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-white mb-1 line-clamp-1">
                  {m.title}
                </h3>
                <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-zinc-400">
                  <span>{m.progress.toLocaleString()}</span>
                  <span>/</span>
                  <span>{m.target.toLocaleString()}</span>
                  {timeLeft && (
                    <>
                      <span>•</span>
                      <span className="text-orange-400 text-[10px] sm:text-xs">{timeLeft}</span>
                    </>
                  )}
                </div>
              </div>
              
              <div className="text-left sm:text-right shrink-0">
                <div className={clsx(
                  'text-base sm:text-lg font-extrabold',
                  canClaim ? 'text-[#FFB300]' : 'text-zinc-300'
                )} style={{ textShadow: canClaim ? '0 0 8px rgba(255,179,0,0.4)' : 'none' }}>
                  {m.rewardLabel}
                </div>
              </div>
            </div>

            {/* 进度条 - 小屏幕优化高度 */}
            <div className="mb-2 sm:mb-3">
              <ProgressBar 
                value={m.progress} 
                max={m.target}
                className="h-1.5 sm:h-2"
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
