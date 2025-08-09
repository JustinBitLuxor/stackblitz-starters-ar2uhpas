'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useVip } from '@/hooks/useVip';
import { useVipStore } from '@/stores/vipStore';
import VipHeader from '@/components/vip/VipHeader';
import VipProgress from '@/components/vip/VipProgress';
import VipTiersSection from '@/components/vip/VipTiersSection';
import VipBenefits from '@/components/vip/VipBenefits';
import VipPerksSummary from '@/components/vip/VipPerksSummary';
import VipFaq from '@/components/vip/VipFaq';
import VipJoinCta from '@/components/vip/VipJoinCta';
import VipRewardHistory from '@/components/vip/VipRewardHistory';
import VipLevelGrid from '@/components/vip/VipLevelGrid';
import VipTierOverview from '@/components/vip/VipTierOverview';
import VipOverview from '@/components/vip/VipOverview';
import { useTheme } from '@/theme/ThemeProvider';
import { vipTiers } from '@/lib/vipConfig';
import { Trophy, Diamond, Gem, Crown, Shield, Wallet, Gift, Users, Award, Clock, AlertCircle, RefreshCw, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function VipClubPage() {
  const router = useRouter();
  const { theme } = useTheme();
  
  // 使用兼容性 hook 和新 store
  const { user, isLoggedIn, error } = useVip();
  const { 
    loading, 
    fetchUserData, 
    fetchStats, 
    fetchRewards, 
    clearError 
  } = useVipStore();

  const [activeSection, setActiveSection] = useState('overview');

  // 初始化数据获取 - 替换强制刷新逻辑
  useEffect(() => {
    if (isLoggedIn && user) {
      // 使用新 Store 的方法获取最新数据
      Promise.all([
        fetchUserData(),
        fetchStats(),
        fetchRewards(),
      ]).catch(console.error);
    }
  }, [isLoggedIn, user, fetchUserData, fetchStats, fetchRewards]);

  // 关闭按钮处理函数
  const handleClose = () => {
    router.back();
  };

  // 错误重试
  const handleRetry = () => {
    clearError();
    if (isLoggedIn && user) {
      Promise.all([
        fetchUserData(),
        fetchStats(),
        fetchRewards(),
      ]).catch(console.error);
    }
  };

  // 错误状态显示
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] p-6 max-w-md w-full text-center"
        >
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Oops! Something went wrong
          </h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <div className="space-y-3">
            <button
              onClick={handleRetry}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Retrying...' : 'Try Again'}
            </button>
            <button
              onClick={handleClose}
              className="w-full text-gray-600 hover:text-gray-800"
            >
              Go Back
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // 加载状态 - 改进的加载界面
  if (loading && !user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your VIP data...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 固定头部 */}
      <div className="sticky top-0 z-50 bg-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm">
        <div className="flex items-center justify-between p-4 max-w-md mx-auto">
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold">VIP Club</h1>
          <div className="w-10"></div>
        </div>
      </div>

      {/* 主要内容 */}
      <div className="max-w-md mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={loading ? 'loading' : 'content'}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* VIP Header with loading overlay */}
            <div className="relative">
              <VipHeader showBackButton={false} />
              {loading && (
                <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                  <div className="bg-white rounded-lg px-4 py-2 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
                      Updating...
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Navigation Tabs */}
            <div className="bg-white border-b border-gray-200 px-4">
              <div className="flex space-x-8">
                {[
                  { id: 'overview', label: 'Overview' },
                  { id: 'benefits', label: 'Benefits' },
                  { id: 'tiers', label: 'Tiers' },
                  { id: 'faq', label: 'FAQ' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveSection(tab.id)}
                    className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                      activeSection === tab.id
                        ? 'border-blue-600 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content Sections */}
            <div className="p-4 space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSection}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeSection === 'overview' && (
                    <div className="space-y-6">
                      {isLoggedIn ? (
                        <>
                          <VipProgress />
                          <VipPerksSummary />
                          <VipRewardHistory />
                        </>
                      ) : (
                        <>
                          <VipOverview />
                          <VipJoinCta />
                        </>
                      )}
                    </div>
                  )}

                  {activeSection === 'benefits' && (
                    <VipBenefits />
                  )}

                  {activeSection === 'tiers' && (
                    <div className="space-y-6">
                      <VipTiersSection />
                      <VipTierOverview />
                    </div>
                  )}

                  {activeSection === 'faq' && (
                    <VipFaq />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 底部安全区域 */}
      <div className="h-20"></div>
    </div>
  );
}