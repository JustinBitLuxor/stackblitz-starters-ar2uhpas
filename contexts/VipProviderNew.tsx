'use client';
import React, { ReactNode, useEffect } from 'react';
import { useVipStore } from '@/stores/vipStore';

interface VipProviderProps {
  children: ReactNode;
}

// 新的 VipProvider - 使用 Store 而不是 Context
export const VipProvider = ({ children }: VipProviderProps) => {
  const { isLoggedIn, fetchUserData, fetchStats, fetchRewards } = useVipStore();

  // 初始化用户数据
  useEffect(() => {
    if (isLoggedIn) {
      // 自动加载用户相关数据
      Promise.all([
        fetchUserData(),
        fetchStats(),
        fetchRewards(),
      ]).catch(console.error);
    }
  }, [isLoggedIn, fetchUserData, fetchStats, fetchRewards]);

  // 检查 localStorage 中的用户数据
  useEffect(() => {
    const checkStoredUser = () => {
      try {
        const storedUser = localStorage.getItem('vip-store');
        if (storedUser) {
          const { state } = JSON.parse(storedUser);
          if (state?.user && state?.isLoggedIn) {
            // 如果有存储的登录状态，触发数据加载
            Promise.all([
              fetchUserData(),
              fetchStats(),
              fetchRewards(),
            ]).catch(console.error);
          }
        }
      } catch (error) {
        console.error('Error checking stored user data:', error);
      }
    };

    checkStoredUser();
  }, [fetchUserData, fetchStats, fetchRewards]);

  return <>{children}</>;
};

export default VipProvider;
