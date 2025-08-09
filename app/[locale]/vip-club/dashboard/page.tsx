// ✅ app/vip-club/dashboard/page.tsx
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { getThemeStyle, getThemeGradientStyle, getThemeBgStyle } from '@/utils/themeColors';
import { useThemeStore } from '@/lib/themeStore';

const VipDashboardPage = () => {
  const { theme } = useThemeStore();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-30 bg-white px-4 py-3 border-b flex items-center gap-3">
        <button onClick={() => router.back()} className="text-gray-600 hover:text-purple-600">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-semibold">My VIP Dashboard</h1>
      </header>

      <main className="px-4 py-6">
        {/* 后续内容可根据等级、返利、进度、奖励等模块插入 */}
        <p className="text-sm text-gray-700">Welcome to your personalized VIP journey overview.</p>
      </main>
    </div>
  );
};

export default VipDashboardPage;
