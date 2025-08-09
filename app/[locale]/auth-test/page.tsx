// 🔐 Auth System Test Page
'use client';

import React, { useState } from 'react';
import { useAuth, useAuthLogin, useAuthUser, useAuthSession, useAuthStats } from '@/hooks/useAuth';

export default function AuthTestPage() {
  const [username, setUsername] = useState('testuser');
  const [password, setPassword] = useState('demo');
  const [otp, setOtp] = useState('123456');

  // Test different hooks
  const auth = useAuth();
  const authLogin = useAuthLogin();
  const authUser = useAuthUser();
  const authSession = useAuthSession();
  const authStats = useAuthStats();

  const handlePasswordLogin = async () => {
    try {
      await authLogin.login({ username, password });
      console.log('✅ Password login successful');
    } catch (error) {
      console.error('❌ Password login failed:', error);
    }
  };

  const handleOTPLogin = async () => {
    try {
      await authLogin.loginWithOTP({ username, otp });
      console.log('✅ OTP login successful');
    } catch (error) {
      console.error('❌ OTP login failed:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.logout();
      console.log('✅ Logout successful');
    } catch (error) {
      console.error('❌ Logout failed:', error);
    }
  };

  const handleRefreshSession = async () => {
    try {
      await authSession.refreshSession();
      console.log('✅ Session refreshed');
    } catch (error) {
      console.error('❌ Session refresh failed:', error);
    }
  };

  const handleVerifySession = async () => {
    try {
      const isValid = await authSession.verifySession();
      console.log('✅ Session verification:', isValid);
    } catch (error) {
      console.error('❌ Session verification failed:', error);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">🔐 Auth System Test</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Login Section */}
        <div className="bg-white rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] p-6">
          <h2 className="text-xl font-semibold mb-4">Login Test</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2 border rounded-md"
                placeholder="Enter username"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded-md"
                placeholder="Enter password (demo)"
              />
            </div>
            
            <button
              onClick={handlePasswordLogin}
              disabled={authLogin.isLoading}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {authLogin.isLoading ? 'Logging in...' : 'Password Login'}
            </button>
            
            <div className="border-t pt-4">
              <label className="block text-sm font-medium mb-1">OTP</label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full px-3 py-2 border rounded-md"
                placeholder="Enter 6-digit OTP"
                maxLength={6}
              />
              <button
                onClick={handleOTPLogin}
                disabled={authLogin.isLoading}
                className="w-full mt-2 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:opacity-50"
              >
                {authLogin.isLoading ? 'Verifying...' : 'OTP Login'}
              </button>
            </div>
            
            {authLogin.error && (
              <div className="text-red-600 text-sm bg-red-50 p-2 rounded">
                {authLogin.error}
              </div>
            )}
          </div>
        </div>

        {/* User Info Section */}
        <div className="bg-white rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] p-6">
          <h2 className="text-xl font-semibold mb-4">User Info</h2>
          
          {auth.isLoggedIn ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={authUser.user?.avatar}
                  alt="Avatar"
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-medium">{authUser.user?.nickname}</p>
                  <p className="text-sm text-gray-500">@{authUser.user?.username}</p>
                </div>
              </div>
              
              <div className="text-sm space-y-1">
                <p><span className="font-medium">Email:</span> {authUser.user?.email}</p>
                <p><span className="font-medium">Phone:</span> {authUser.user?.phone}</p>
                <p><span className="font-medium">Verified:</span> {authUser.user?.isVerified ? '✅' : '❌'}</p>
                <p><span className="font-medium">Created:</span> {authUser.user?.createdAt ? new Date(authUser.user.createdAt).toLocaleDateString() : 'N/A'}</p>
                <p><span className="font-medium">Last Login:</span> {authUser.user?.lastLoginAt ? new Date(authUser.user.lastLoginAt).toLocaleDateString() : 'N/A'}</p>
              </div>
              
              <div className="pt-4 space-y-2">
                <button
                  onClick={handleLogout}
                  className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700"
                >
                  Logout
                </button>
                <button
                  onClick={() => authUser.fetchUserData()}
                  className="w-full bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700"
                >
                  Refresh User Data
                </button>
              </div>
            </div>
          ) : (
            <p className="text-gray-500">Not logged in</p>
          )}
        </div>

        {/* Session Section */}
        <div className="bg-white rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] p-6">
          <h2 className="text-xl font-semibold mb-4">Session Info</h2>
          
          {authSession.session ? (
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-medium">Access Token:</p>
                <p className="text-gray-600 break-all">{authSession.session.accessToken}</p>
              </div>
              <div>
                <p className="font-medium">Expires At:</p>
                <p className="text-gray-600">{new Date(authSession.session.expiresAt).toLocaleString()}</p>
              </div>
              
              <div className="pt-4 space-y-2">
                <button
                  onClick={handleRefreshSession}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
                >
                  Refresh Session
                </button>
                <button
                  onClick={handleVerifySession}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700"
                >
                  Verify Session
                </button>
              </div>
            </div>
          ) : (
            <p className="text-gray-500">No active session</p>
          )}
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] p-6">
          <h2 className="text-xl font-semibold mb-4">Auth Stats</h2>
          
          {authStats.stats ? (
            <div className="space-y-2 text-sm">
              <p><span className="font-medium">Total Logins:</span> {authStats.stats.totalLogins}</p>
              <p><span className="font-medium">Login Streak:</span> {authStats.stats.loginStreak} days</p>
              <p><span className="font-medium">Account Age:</span> {authStats.stats.accountAge} days</p>
              <p><span className="font-medium">Last IP:</span> {authStats.stats.lastLoginIp}</p>
              
              <button
                onClick={() => authStats.fetchStats()}
                className="w-full mt-4 bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700"
              >
                Refresh Stats
              </button>
            </div>
          ) : (
            <div>
              <p className="text-gray-500 mb-4">No stats available</p>
              <button
                onClick={() => authStats.fetchStats()}
                className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700"
              >
                Load Stats
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Debug Info */}
      <div className="mt-8 bg-gray-100 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">🔍 Debug Info</h3>
        <div className="space-y-2 text-sm font-mono">
          <p><span className="font-bold">isLoggedIn:</span> {auth.isLoggedIn.toString()}</p>
          <p><span className="font-bold">isLoading:</span> {auth.isLoading.toString()}</p>
          <p><span className="font-bold">error:</span> {auth.error || 'null'}</p>
          <p><span className="font-bold">userId:</span> {auth.user?.id || 'null'}</p>
          <p><span className="font-bold">sessionExists:</span> {(!!authSession.session).toString()}</p>
        </div>
      </div>
    </div>
  );
}
