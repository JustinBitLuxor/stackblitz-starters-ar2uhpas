// 🔐 Auth Provider (New Standardized Version)
'use client';

import React, { useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';

interface AuthProviderNewProps {
  children: React.ReactNode;
}

export default function AuthProviderNew({ children }: AuthProviderNewProps) {
  const { verifySession, isLoggedIn, session } = useAuthStore();

  // Auto-verify session on app load
  useEffect(() => {
    const initializeAuth = async () => {
      if (session?.accessToken && !isLoggedIn) {
        try {
          await verifySession();
        } catch (error) {
          console.error('Session verification failed:', error);
        }
      }
    };

    initializeAuth();
  }, [session, isLoggedIn, verifySession]);

  // Auto-refresh session before expiry
  useEffect(() => {
    if (!session?.expiresAt) return;

    const expiryTime = new Date(session.expiresAt).getTime();
    const currentTime = Date.now();
    const timeUntilExpiry = expiryTime - currentTime;
    
    // Refresh 5 minutes before expiry
    const refreshTime = timeUntilExpiry - 5 * 60 * 1000;
    
    if (refreshTime > 0) {
      const refreshTimer = setTimeout(async () => {
        try {
          await useAuthStore.getState().refreshSession();
        } catch (error) {
          console.error('Auto session refresh failed:', error);
        }
      }, refreshTime);

      return () => clearTimeout(refreshTimer);
    }
  }, [session]);

  return <>{children}</>;
}
