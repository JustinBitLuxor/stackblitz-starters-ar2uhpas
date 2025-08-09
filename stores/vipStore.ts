'use client';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { VipUser, VipStats, VipReward, VipTransaction } from '@/types/vip';
import {
  apiLoginVip,
  apiFetchVipUser,
  apiFetchVipStats,
  apiFetchVipRewards,
  apiFetchVipTransactions,
  apiClaimVipReward,
  apiUpdateVipUser,
} from '@/lib/vipMock';

interface VipState {
  // 数据状态
  user: VipUser | null;
  stats: VipStats | null;
  rewards: VipReward[];
  transactions: VipTransaction[];
  
  // UI 状态
  isLoggedIn: boolean;
  loading: boolean;
  error: string | null;
  
  // 操作方法
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  fetchUserData: () => Promise<void>;
  fetchStats: () => Promise<void>;
  fetchRewards: () => Promise<void>;
  fetchTransactions: () => Promise<void>;
  claimReward: (rewardId: string) => Promise<void>;
  updateUser: (updates: Partial<VipUser>) => Promise<void>;
  clearError: () => void;
  
  // 计算属性方法
  getAvailableRewards: () => number;
  getPendingRewards: () => number;
  getClaimedRewards: () => number;
}

export const useVipStore = create<VipState>()(
  persist(
    (set, get) => ({
      // 初始状态
      user: null,
      stats: null,
      rewards: [],
      transactions: [],
      isLoggedIn: false,
      loading: false,
      error: null,

      // 登录
      login: async (username: string, password: string) => {
        set({ loading: true, error: null });
        try {
          const user = await apiLoginVip(username, password);
          set({ 
            user, 
            isLoggedIn: true, 
            loading: false 
          });
          
          // 登录成功后自动获取用户数据
          await get().fetchUserData();
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Login failed', 
            loading: false 
          });
          throw error;
        }
      },

      // 登出
      logout: () => {
        set({
          user: null,
          stats: null,
          rewards: [],
          transactions: [],
          isLoggedIn: false,
          loading: false,
          error: null,
        });
        
        // 清除持久化数据
        localStorage.removeItem('vip_user');
      },

      // 获取用户数据
      fetchUserData: async () => {
        const { user } = get();
        if (!user) return;
        
        set({ loading: true, error: null });
        try {
          const userData = await apiFetchVipUser(user.id);
          set({ user: userData, loading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to fetch user data', 
            loading: false 
          });
        }
      },

      // 获取统计数据
      fetchStats: async () => {
        const { user } = get();
        if (!user) return;
        
        set({ loading: true, error: null });
        try {
          const stats = await apiFetchVipStats(user.id);
          set({ stats, loading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to fetch stats', 
            loading: false 
          });
        }
      },

      // 获取奖励数据
      fetchRewards: async () => {
        const { user } = get();
        if (!user) return;
        
        set({ loading: true, error: null });
        try {
          const rewards = await apiFetchVipRewards(user.id);
          set({ rewards, loading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to fetch rewards', 
            loading: false 
          });
        }
      },

      // 获取交易记录
      fetchTransactions: async () => {
        const { user } = get();
        if (!user) return;
        
        set({ loading: true, error: null });
        try {
          const transactions = await apiFetchVipTransactions(user.id);
          set({ transactions, loading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to fetch transactions', 
            loading: false 
          });
        }
      },

      // 领取奖励
      claimReward: async (rewardId: string) => {
        set({ loading: true, error: null });
        try {
          const claimedReward = await apiClaimVipReward(rewardId);
          
          // 更新本地奖励状态
          set(state => ({
            rewards: state.rewards.map(reward =>
              reward.id === rewardId ? claimedReward : reward
            ),
            loading: false
          }));
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to claim reward', 
            loading: false 
          });
          throw error;
        }
      },

      // 更新用户信息
      updateUser: async (updates: Partial<VipUser>) => {
        const { user } = get();
        if (!user) return;
        
        set({ loading: true, error: null });
        try {
          const updatedUser = await apiUpdateVipUser(user.id, updates);
          set({ user: updatedUser, loading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to update user', 
            loading: false 
          });
          throw error;
        }
      },

      // 清除错误
      clearError: () => {
        set({ error: null });
      },

      // 计算可用奖励
      getAvailableRewards: () => {
        const { rewards } = get();
        return rewards.filter(reward => !reward.claimed).length;
      },

      // 计算待领取奖励金额
      getPendingRewards: () => {
        const { rewards } = get();
        return rewards
          .filter(reward => !reward.claimed)
          .reduce((total, reward) => total + reward.amount, 0);
      },

      // 计算已领取奖励金额
      getClaimedRewards: () => {
        const { rewards } = get();
        return rewards
          .filter(reward => reward.claimed)
          .reduce((total, reward) => total + reward.amount, 0);
      },
    }),
    {
      name: 'vip-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        isLoggedIn: state.isLoggedIn,
      }),
    }
  )
);
