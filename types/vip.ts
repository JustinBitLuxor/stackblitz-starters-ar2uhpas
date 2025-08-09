// VIP Club Types
export interface VipUser {
  id: string;
  username: string;
  currentLevel: number;
  totalDeposit: number;
  currentAmount: number;
  requiredAmount: number;
  joinDate: string;
  lastActive: string;
}

export interface VipReward {
  id: string;
  type: 'daily' | 'weekly' | 'monthly' | 'upgrade';
  amount: number;
  claimed: boolean;
  claimDate?: string;
  expiryDate: string;
}

export interface VipTransaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'bonus' | 'rebate';
  amount: number;
  timestamp: string;
  description: string;
  status: 'pending' | 'completed' | 'failed';
}

export interface VipStats {
  totalDeposits: number;
  totalWithdrawals: number;
  totalBonuses: number;
  totalRebates: number;
  currentBalance: number;
  vipLevel: number;
  daysAsMember: number;
  // 兼容旧接口
  totalRewards?: number;
  vipPoints?: number;
}

// Component Props Types
export interface VipProgressProps {
  currentLevel: string;
  nextLevel: string;
  currentAmount: number;
  requiredAmount: number;
  className?: string;
}

export interface VipBenefitsProps {
  className?: string;
  showAllLevels?: boolean;
}

export interface VipFaqProps {
  className?: string;
  category?: 'general' | 'benefits' | 'upgrade' | 'bonus';
}

export interface VipHeaderProps {
  showBackButton?: boolean;
  showLoginButton?: boolean;
  title?: string;
}

// API Response Types
export interface VipApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface VipLevelResponse {
  currentLevel: VipLevel;
  nextLevel: VipLevel | null;
  progress: number;
  remainingAmount: number;
}

// Utility Types
export type VipLevelName = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
export type VipBonusType = 'daily' | 'weekly' | 'monthly' | 'upgrade';
export type VipTransactionType = 'deposit' | 'withdrawal' | 'bonus' | 'rebate'; 