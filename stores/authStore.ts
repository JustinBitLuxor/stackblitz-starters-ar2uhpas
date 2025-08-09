// 🔐 Auth Zustand Store
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState, AuthUser, AuthSession, AuthCredentials, AuthOTPCredentials, AuthStats } from '@/types/auth';
import { 
  apiLogin, 
  apiLoginWithOTP, 
  apiLogout, 
  apiVerifySession, 
  apiRefreshSession,
  apiGetUserData,
  apiGetAuthStats 
} from '@/lib/authMock';

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      // Initial State
      user: null,
      session: null,
      isLoggedIn: false,
      isLoading: false,
      error: null,
      stats: null,

      // Actions
      login: async (credentials: AuthCredentials) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await apiLogin(credentials);
          
          if (response.success && response.session) {
            set({
              user: response.session.user,
              session: response.session,
              isLoggedIn: true,
              isLoading: false,
              error: null,
            });
            
            // 异步获取统计数据
            get().fetchStats().catch(console.error);
          } else {
            throw new Error(response.message || 'Login failed');
          }
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Login failed';
          set({
            user: null,
            session: null,
            isLoggedIn: false,
            isLoading: false,
            error: errorMessage,
          });
          throw error;
        }
      },

      loginWithOTP: async (credentials: AuthOTPCredentials) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await apiLoginWithOTP(credentials);
          
          if (response.success && response.session) {
            set({
              user: response.session.user,
              session: response.session,
              isLoggedIn: true,
              isLoading: false,
              error: null,
            });
            
            // 异步获取统计数据
            get().fetchStats().catch(console.error);
          } else {
            throw new Error(response.message || 'OTP verification failed');
          }
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'OTP verification failed';
          set({
            user: null,
            session: null,
            isLoggedIn: false,
            isLoading: false,
            error: errorMessage,
          });
          throw error;
        }
      },

      logout: async () => {
        set({ isLoading: true });
        
        try {
          await apiLogout();
          set({
            user: null,
            session: null,
            isLoggedIn: false,
            isLoading: false,
            error: null,
            stats: null,
          });
        } catch (error) {
          console.error('Logout error:', error);
          // 即使 API 调用失败，也要清除本地状态
          set({
            user: null,
            session: null,
            isLoggedIn: false,
            isLoading: false,
            error: null,
            stats: null,
          });
        }
      },

      refreshSession: async () => {
        const { session } = get();
        if (!session?.refreshToken) {
          throw new Error('No refresh token available');
        }

        set({ isLoading: true, error: null });
        
        try {
          const response = await apiRefreshSession(session.refreshToken);
          
          if (response.success && response.session) {
            set({
              user: response.session.user,
              session: response.session,
              isLoggedIn: true,
              isLoading: false,
              error: null,
            });
          } else {
            throw new Error(response.message || 'Session refresh failed');
          }
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Session refresh failed';
          set({
            user: null,
            session: null,
            isLoggedIn: false,
            isLoading: false,
            error: errorMessage,
            stats: null,
          });
          throw error;
        }
      },

      verifySession: async (): Promise<boolean> => {
        const { session } = get();
        if (!session?.accessToken) {
          return false;
        }

        try {
          const response = await apiVerifySession(session.accessToken);
          
          if (response.success && response.user) {
            set({
              user: response.user,
              isLoggedIn: true,
              error: null,
            });
            return true;
          } else {
            set({
              user: null,
              session: null,
              isLoggedIn: false,
              error: response.message || 'Session verification failed',
            });
            return false;
          }
        } catch (error) {
          console.error('Session verification error:', error);
          set({
            user: null,
            session: null,
            isLoggedIn: false,
            error: 'Session verification failed',
          });
          return false;
        }
      },

      clearError: () => {
        set({ error: null });
      },

      // Data fetching
      fetchUserData: async () => {
        const { user } = get();
        if (!user?.id) return;

        try {
          const updatedUser = await apiGetUserData(user.id);
          set({ user: updatedUser });
        } catch (error) {
          console.error('Failed to fetch user data:', error);
        }
      },

      fetchStats: async () => {
        const { user } = get();
        if (!user?.id) return;

        try {
          const stats = await apiGetAuthStats(user.id);
          set({ stats });
        } catch (error) {
          console.error('Failed to fetch auth stats:', error);
        }
      },
    }),
    {
      name: 'auth-store',
      partialize: (state) => ({
        user: state.user,
        session: state.session,
        isLoggedIn: state.isLoggedIn,
        stats: state.stats,
      }),
    }
  )
);
