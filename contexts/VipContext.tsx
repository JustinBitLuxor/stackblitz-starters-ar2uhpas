'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface VipUser {
  username: string;
  currentLevel: number;
  currentAmount: number;
  requiredAmount: number;
  avatar?: string;
  nickname?: string;
}

interface VipStats {
  totalDeposits: number;
  totalWithdrawals: number;
  totalRewards: number;
  vipPoints: number;
}

interface VipRewards {
  availableRewards: number;
  pendingRewards: number;
  claimedRewards: number;
}

interface VipContextType {
  user: VipUser | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  stats: VipStats;
  rewards: VipRewards;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  refreshUserData: () => Promise<void>;
}

const VipContext = createContext<VipContextType | undefined>(undefined);

export const useVipContext = () => {
  const context = useContext(VipContext);
  if (context === undefined) {
    throw new Error('useVipContext must be used within a VipProvider');
  }
  return context;
};

interface VipProviderProps {
  children: ReactNode;
}

export const VipProvider = ({ children }: VipProviderProps) => {
  const [user, setUser] = useState<VipUser | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState<VipStats>({
    totalDeposits: 0,
    totalWithdrawals: 0,
    totalRewards: 0,
    vipPoints: 0,
  });
  const [rewards, setRewards] = useState<VipRewards>({
    availableRewards: 0,
    pendingRewards: 0,
    claimedRewards: 0,
  });

  // 检查localStorage中的用户数据
  useEffect(() => {
    const checkUserData = () => {
      try {
        const storedUser = localStorage.getItem('vip_user');
        if (storedUser) {
          const userData = JSON.parse(storedUser);
          setUser(userData);
          setIsLoggedIn(true);
        } else {
          setUser(null);
          setIsLoggedIn(false);
        }
      } catch (error) {
        console.error('Error reading user data from localStorage:', error);
        setUser(null);
        setIsLoggedIn(false);
      }
      setIsLoading(false);
    };

    checkUserData();
  }, []);

  // 模拟API调用获取用户统计数据
  const fetchUserStats = async (userId: string): Promise<VipStats> => {
    // 模拟API延迟 - 减少延迟时间
    await new Promise(resolve => setTimeout(resolve, 100));
    
    return {
      totalDeposits: 15000,
      totalWithdrawals: 8000,
      totalRewards: 2500,
      vipPoints: 1250,
    };
  };

  // 模拟API调用获取奖励数据
  const fetchUserRewards = async (userId: string): Promise<VipRewards> => {
    // 模拟API延迟 - 减少延迟时间
    await new Promise(resolve => setTimeout(resolve, 50));
    
    return {
      availableRewards: 500,
      pendingRewards: 200,
      claimedRewards: 1800,
    };
  };

  // 登录功能
  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      
      // 生成默认昵称 - kingph + 字母和数字的6位随机值
      const generateDefaultNickname = () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let result = 'kingph';
        for (let i = 0; i < 6; i++) {
          result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
      };
      
      // 模拟登录成功
      const userData: VipUser = {
        username,
        currentLevel: 3,
        currentAmount: 2500,
        requiredAmount: 5000,
        avatar: '/images/vip/persona/6f1cf1f301d4a46a0555315fa91f116e.avif', // 默认Gold头像
        nickname: generateDefaultNickname(),
      };
      
      // 保存到localStorage
      localStorage.setItem('vip_user', JSON.stringify(userData));
      
      // 立即设置用户数据，让界面快速响应
      setUser(userData);
      setIsLoggedIn(true);
      setIsLoading(false);
      
      // 异步加载统计数据，不阻塞登录流程
      Promise.all([
        fetchUserStats(username),
        fetchUserRewards(username)
      ]).then(([userStats, userRewards]) => {
        setStats(userStats);
        setRewards(userRewards);
      }).catch(error => {
        console.error('Failed to load user stats:', error);
      });
      
      return true;
    } catch (error) {
      console.error('Login failed:', error);
      setIsLoading(false);
      return false;
    }
  };

  // 登出功能
  const logout = () => {
    localStorage.removeItem('vip_user');
    setUser(null);
    setIsLoggedIn(false);
    setStats({
      totalDeposits: 0,
      totalWithdrawals: 0,
      totalRewards: 0,
      vipPoints: 0,
    });
    setRewards({
      availableRewards: 0,
      pendingRewards: 0,
      claimedRewards: 0,
    });
    
    // 检查是否有保存的榜单页面地址，如果有则返回
    const redirectUrl = sessionStorage.getItem('redirectAfterLogin');
    if (redirectUrl && redirectUrl.includes('/leaderboard')) {
      // 延迟一下确保状态更新完成
      setTimeout(() => {
        window.location.href = redirectUrl;
      }, 100);
    }
  };

  // 刷新用户数据
  const refreshUserData = async () => {
    if (!user) return;
    
    try {
      setIsLoading(true);
      
      // 重新获取统计数据
      const userStats = await fetchUserStats(user.username);
      setStats(userStats);
      
      // 重新获取奖励数据
      const userRewards = await fetchUserRewards(user.username);
      setRewards(userRewards);
      
    } catch (error) {
      console.error('Failed to refresh user data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const value = {
    user,
    isLoggedIn,
    isLoading,
    stats,
    rewards,
    login,
    logout,
    refreshUserData,
  };

  return (
    <VipContext.Provider value={value}>
      {children}
    </VipContext.Provider>
  );
}; 