import type { VipUser, VipStats, VipReward, VipTransaction } from '@/types/vip';

// 模拟网络延迟和错误
const sleep = (ms: number) => new Promise(res => setTimeout(res, ms));
const randomFail = (probability = 0.05) => Math.random() < probability;

// Mock 用户数据
const mockVipUser: VipUser = {
  id: 'vip_user_001',
  username: 'VIPPlayer',
  currentLevel: 3,
  totalDeposit: 25000,
  currentAmount: 15000,
  requiredAmount: 35000,
  joinDate: '2024-01-15',
  lastActive: new Date().toISOString(),
};

// Mock 统计数据
const mockVipStats: VipStats = {
  totalDeposits: 25000,
  totalWithdrawals: 8000,
  totalBonuses: 2500,
  totalRebates: 1200,
  currentBalance: 18300,
  vipLevel: 3,
  daysAsMember: 45,
};

// Mock 奖励数据
const mockVipRewards: VipReward[] = [
  {
    id: 'reward_001',
    type: 'daily',
    amount: 100,
    claimed: false,
    expiryDate: '2024-12-31',
  },
  {
    id: 'reward_002',
    type: 'weekly',
    amount: 500,
    claimed: false,
    expiryDate: '2024-12-31',
  },
  {
    id: 'reward_003',
    type: 'monthly',
    amount: 2000,
    claimed: true,
    claimDate: '2024-01-01',
    expiryDate: '2024-12-31',
  },
];

// Mock 交易记录
const mockVipTransactions: VipTransaction[] = [
  {
    id: 'tx_001',
    type: 'deposit',
    amount: 5000,
    timestamp: '2024-01-20T10:30:00Z',
    description: 'Bank Transfer Deposit',
    status: 'completed',
  },
  {
    id: 'tx_002',
    type: 'bonus',
    amount: 500,
    timestamp: '2024-01-19T15:45:00Z',
    description: 'VIP Level Up Bonus',
    status: 'completed',
  },
  {
    id: 'tx_003',
    type: 'withdrawal',
    amount: 2000,
    timestamp: '2024-01-18T09:15:00Z',
    description: 'Withdrawal to Bank',
    status: 'pending',
  },
];

// API 方法
export async function apiLoginVip(username: string, password: string): Promise<VipUser> {
  await sleep(800 + Math.random() * 400);
  
  if (randomFail(0.1)) {
    throw new Error('Network error, please try again.');
  }
  
  // 简单的模拟登录验证 - 接受任何合理的用户名和 demo 密码
  if (password === 'demo' && username && username.length >= 3) {
    // 返回动态用户数据，使用输入的用户名
    return {
      ...mockVipUser,
      id: `vip_${username.toLowerCase()}`,
      username: username,
    };
  }
  
  throw new Error('Invalid username or password');
}

export async function apiFetchVipUser(userId: string): Promise<VipUser> {
  await sleep(300 + Math.random() * 200);
  
  if (randomFail()) {
    throw new Error('Failed to fetch user data');
  }
  
  return mockVipUser;
}

export async function apiFetchVipStats(userId: string): Promise<VipStats> {
  await sleep(200 + Math.random() * 300);
  
  if (randomFail()) {
    throw new Error('Failed to fetch stats');
  }
  
  return mockVipStats;
}

export async function apiFetchVipRewards(userId: string): Promise<VipReward[]> {
  await sleep(150 + Math.random() * 250);
  
  if (randomFail()) {
    throw new Error('Failed to fetch rewards');
  }
  
  return mockVipRewards;
}

export async function apiFetchVipTransactions(userId: string): Promise<VipTransaction[]> {
  await sleep(250 + Math.random() * 300);
  
  if (randomFail()) {
    throw new Error('Failed to fetch transactions');
  }
  
  return mockVipTransactions;
}

export async function apiClaimVipReward(rewardId: string): Promise<VipReward> {
  await sleep(400 + Math.random() * 300);
  
  if (randomFail(0.08)) {
    throw new Error('Failed to claim reward, please try again.');
  }
  
  const reward = mockVipRewards.find(r => r.id === rewardId);
  if (!reward) {
    throw new Error('Reward not found');
  }
  
  if (reward.claimed) {
    throw new Error('Reward already claimed');
  }
  
  // 模拟领取奖励
  const claimedReward = {
    ...reward,
    claimed: true,
    claimDate: new Date().toISOString(),
  };
  
  return claimedReward;
}

export async function apiUpdateVipUser(userId: string, updates: Partial<VipUser>): Promise<VipUser> {
  await sleep(500 + Math.random() * 300);
  
  if (randomFail()) {
    throw new Error('Failed to update user data');
  }
  
  return {
    ...mockVipUser,
    ...updates,
  };
}
