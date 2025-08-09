// 🔐 Auth Compatibility Hooks
import { useAuthStore } from '@/stores/authStore';
import { AuthUser, AuthSession, AuthStats, AuthCredentials, AuthOTPCredentials } from '@/types/auth';

// Main Auth Hook - for general use
export function useAuth() {
  const {
    user,
    session,
    isLoggedIn,
    isLoading,
    error,
    stats,
    login,
    loginWithOTP,
    logout,
    refreshSession,
    verifySession,
    clearError,
    fetchUserData,
    fetchStats,
  } = useAuthStore();

  return {
    // State
    user,
    session,
    isLoggedIn,
    isLoading,
    error,
    stats,
    
    // Actions
    login,
    loginWithOTP,
    logout,
    refreshSession,
    verifySession,
    clearError,
    
    // Data fetching
    fetchUserData,
    fetchStats,
  };
}

// Login-specific Hook
export function useAuthLogin() {
  const { login, loginWithOTP, isLoading, error, clearError } = useAuthStore();

  return {
    login,
    loginWithOTP,
    isLoading,
    error,
    clearError,
  };
}

// User-specific Hook
export function useAuthUser() {
  const { user, isLoggedIn, fetchUserData } = useAuthStore();

  return {
    user,
    isLoggedIn,
    fetchUserData,
  };
}

// Session-specific Hook
export function useAuthSession() {
  const { session, refreshSession, verifySession, logout } = useAuthStore();

  return {
    session,
    refreshSession,
    verifySession,
    logout,
  };
}

// Stats-specific Hook
export function useAuthStats() {
  const { stats, fetchStats } = useAuthStore();

  return {
    stats,
    fetchStats,
  };
}

// Raw Store Access (for advanced use cases)
export function useAuthStoreRaw() {
  return useAuthStore();
}

// Compatibility Hook for existing VIP-related components
// This provides the same interface as the old VipContext
export function useAuthVipCompatibility() {
  const {
    user,
    isLoggedIn,
    isLoading,
    login,
    logout,
    fetchUserData,
  } = useAuthStore();

  // Transform AuthUser to VipUser format for backward compatibility
  const vipUser = user ? {
    id: user.id,
    username: user.username,
    nickname: user.nickname,
    avatar: user.avatar,
    currentLevel: 3, // Default VIP level
    currentAmount: 2500, // Default amount
    requiredAmount: 5000, // Default required
    joinDate: user.createdAt,
    lastActive: user.lastLoginAt,
  } : null;

  const vipLogin = async (username: string, password: string): Promise<boolean> => {
    try {
      await login({ username, password });
      return true;
    } catch (error) {
      return false;
    }
  };

  return {
    user: vipUser,
    isLoggedIn,
    isLoading,
    login: vipLogin,
    logout,
    refreshUserData: fetchUserData,
    // Mock VIP-specific data
    stats: {
      totalDeposits: 15000,
      totalWithdrawals: 8000,
      totalRewards: 2500,
      vipPoints: 1250,
    },
    rewards: {
      availableRewards: 500,
      pendingRewards: 200,
      claimedRewards: 1800,
    },
  };
}
