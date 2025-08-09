'use client';
import { useVipStore } from '@/stores/vipStore';
import { useMemo } from 'react';

// 兼容性 Hook - 保持与原 VipContext 相同的接口
export function useVip() {
  const {
    user,
    stats,
    rewards,
    isLoggedIn,
    loading,
    error,
    login,
    logout,
    fetchUserData,
    fetchStats,
    fetchRewards,
    claimReward,
    getAvailableRewards,
    getPendingRewards,
    getClaimedRewards,
  } = useVipStore();

  // 兼容旧接口的奖励数据格式
  const legacyRewards = useMemo(() => ({
    availableRewards: getPendingRewards(),
    pendingRewards: getAvailableRewards(),
    claimedRewards: getClaimedRewards(),
  }), [getPendingRewards, getAvailableRewards, getClaimedRewards]);

  // 兼容旧接口的统计数据格式
  const legacyStats = useMemo(() => {
    if (!stats) {
      return {
        totalDeposits: 0,
        totalWithdrawals: 0,
        totalRewards: 0,
        vipPoints: 0,
      };
    }
    
    return {
      totalDeposits: stats.totalDeposits,
      totalWithdrawals: stats.totalWithdrawals,
      totalRewards: stats.totalBonuses + stats.totalRebates,
      vipPoints: stats.vipLevel * 100, // 简单的计算逻辑
    };
  }, [stats]);

  // 刷新用户数据 - 兼容旧接口
  const refreshUserData = async () => {
    if (!isLoggedIn) return;
    
    await Promise.all([
      fetchUserData(),
      fetchStats(),
      fetchRewards(),
    ]);
  };

  return {
    // 用户数据
    user,
    isLoggedIn,
    isLoading: loading,
    
    // 兼容旧格式的数据
    stats: legacyStats,
    rewards: legacyRewards,
    
    // 新的完整数据
    fullStats: stats,
    fullRewards: rewards,
    
    // 方法
    login,
    logout,
    refreshUserData,
    claimReward,
    
    // 错误处理
    error,
  };
}

// 新的 Hook - 使用完整的 Store 功能
export function useVipStoreRaw() {
  return useVipStore();
}