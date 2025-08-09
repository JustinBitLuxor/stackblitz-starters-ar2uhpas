'use client';
import React, { useState } from 'react';
import { useVip } from '@/hooks/useVip';
import { motion } from 'framer-motion';

export default function VipTestPage() {
  const {
    user,
    isLoggedIn,
    isLoading,
    stats,
    rewards,
    fullStats,
    fullRewards,
    login,
    logout,
    refreshUserData,
    error,
  } = useVip();

  const [loginForm, setLoginForm] = useState({ username: '', password: '' });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(loginForm.username, loginForm.password);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          VIP System Test Page
        </h1>

        {/* 错误显示 */}
        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-4 text-red-700">
            Error: {error}
          </div>
        )}

        {/* 登录状态 */}
        <div className="mb-8 rounded-lg bg-white p-6 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
          <h2 className="mb-4 text-xl font-semibold">Authentication Status</h2>
          <p className="mb-2">
            <strong>Logged in:</strong> {isLoggedIn ? 'Yes' : 'No'}
          </p>
          <p className="mb-4">
            <strong>Loading:</strong> {isLoading ? 'Yes' : 'No'}
          </p>

          {!isLoggedIn ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Username (try: demo)
                </label>
                <input
                  type="text"
                  value={loginForm.username}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, username: e.target.value })
                  }
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Password (try: demo)
                </label>
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, password: e.target.value })
                  }
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {isLoading ? 'Logging in...' : 'Login'}
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <button
                onClick={logout}
                className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700"
              >
                Logout
              </button>
              <button
                onClick={refreshUserData}
                disabled={isLoading}
                className="ml-2 rounded-md bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:opacity-50"
              >
                {isLoading ? 'Refreshing...' : 'Refresh Data'}
              </button>
            </div>
          )}
        </div>

        {/* 用户信息 */}
        {user && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 rounded-lg bg-white p-6 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]"
          >
            <h2 className="mb-4 text-xl font-semibold">User Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <strong>Username:</strong> {user.username}
              </div>
              <div>
                <strong>Current Level:</strong> {user.currentLevel}
              </div>
              <div>
                <strong>Total Deposit:</strong> ₱{user.totalDeposit.toLocaleString()}
              </div>
              <div>
                <strong>Current Amount:</strong> ₱{user.currentAmount.toLocaleString()}
              </div>
              <div>
                <strong>Required Amount:</strong> ₱{user.requiredAmount.toLocaleString()}
              </div>
              <div>
                <strong>Join Date:</strong> {user.joinDate}
              </div>
            </div>
          </motion.div>
        )}

        {/* 统计数据对比 */}
        {isLoggedIn && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* 兼容格式的统计 */}
            <div className="rounded-lg bg-white p-6 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
              <h2 className="mb-4 text-xl font-semibold">Legacy Stats Format</h2>
              <div className="space-y-2">
                <div>
                  <strong>Total Deposits:</strong> ₱{stats.totalDeposits.toLocaleString()}
                </div>
                <div>
                  <strong>Total Withdrawals:</strong> ₱{stats.totalWithdrawals.toLocaleString()}
                </div>
                <div>
                  <strong>Total Rewards:</strong> ₱{stats.totalRewards.toLocaleString()}
                </div>
                <div>
                  <strong>VIP Points:</strong> {stats.vipPoints.toLocaleString()}
                </div>
              </div>
            </div>

            {/* 新格式的统计 */}
            <div className="rounded-lg bg-white p-6 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
              <h2 className="mb-4 text-xl font-semibold">New Stats Format</h2>
              {fullStats ? (
                <div className="space-y-2">
                  <div>
                    <strong>Total Deposits:</strong> ₱{fullStats.totalDeposits.toLocaleString()}
                  </div>
                  <div>
                    <strong>Total Withdrawals:</strong> ₱{fullStats.totalWithdrawals.toLocaleString()}
                  </div>
                  <div>
                    <strong>Total Bonuses:</strong> ₱{fullStats.totalBonuses.toLocaleString()}
                  </div>
                  <div>
                    <strong>Total Rebates:</strong> ₱{fullStats.totalRebates.toLocaleString()}
                  </div>
                  <div>
                    <strong>Current Balance:</strong> ₱{fullStats.currentBalance.toLocaleString()}
                  </div>
                  <div>
                    <strong>VIP Level:</strong> {fullStats.vipLevel}
                  </div>
                  <div>
                    <strong>Days as Member:</strong> {fullStats.daysAsMember}
                  </div>
                </div>
              ) : (
                <p className="text-gray-500">No stats data available</p>
              )}
            </div>
          </div>
        )}

        {/* 奖励数据对比 */}
        {isLoggedIn && (
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* 兼容格式的奖励 */}
            <div className="rounded-lg bg-white p-6 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
              <h2 className="mb-4 text-xl font-semibold">Legacy Rewards Format</h2>
              <div className="space-y-2">
                <div>
                  <strong>Available Rewards:</strong> ₱{rewards.availableRewards.toLocaleString()}
                </div>
                <div>
                  <strong>Pending Rewards:</strong> {rewards.pendingRewards}
                </div>
                <div>
                  <strong>Claimed Rewards:</strong> ₱{rewards.claimedRewards.toLocaleString()}
                </div>
              </div>
            </div>

            {/* 新格式的奖励 */}
            <div className="rounded-lg bg-white p-6 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
              <h2 className="mb-4 text-xl font-semibold">New Rewards Format</h2>
              <div className="space-y-4">
                {fullRewards.map((reward) => (
                  <div
                    key={reward.id}
                    className={`rounded p-3 ${
                      reward.claimed ? 'bg-gray-100' : 'bg-green-50'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <strong>{reward.type.toUpperCase()}:</strong> ₱{reward.amount.toLocaleString()}
                      </div>
                      <div className={`text-sm ${reward.claimed ? 'text-gray-500' : 'text-green-600'}`}>
                        {reward.claimed ? 'Claimed' : 'Available'}
                      </div>
                    </div>
                    {reward.claimed && reward.claimDate && (
                      <div className="text-xs text-gray-500 mt-1">
                        Claimed: {new Date(reward.claimDate).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
