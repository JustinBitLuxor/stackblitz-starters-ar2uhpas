// ✅ components/vip/VipProgress.tsx
'use client';

import React from 'react';
import { Progress } from '@/components/ui/progress';
import { VipProgressProps } from '@/types/vip';
import { Trophy, TrendingUp } from 'lucide-react';
import { useThemeStore } from '@/lib/themeStore';
import { getThemeTextColor, getThemeBgStyle } from '@/utils/themeColors';
import { useVip } from '@/hooks/useVip';

const VipProgress: React.FC<Partial<VipProgressProps>> = ({
  currentLevel: propCurrentLevel,
  nextLevel: propNextLevel,
  currentAmount: propCurrentAmount,
  requiredAmount: propRequiredAmount,
  className,
}) => {
  // 从 VIP store 获取数据作为默认值
  const { user, stats } = useVip();
  
  // 使用 props 或从 store 获取的数据
  const currentLevel = propCurrentLevel || (user ? `VIP ${user.currentLevel}` : 'VIP 0');
  const nextLevel = propNextLevel || (user && user.currentLevel < 10 ? `VIP ${user.currentLevel + 1}` : null);
  const currentAmount = propCurrentAmount ?? (user?.currentAmount || 0);
  const requiredAmount = propRequiredAmount ?? (user?.requiredAmount || 1000);
  const { theme } = useThemeStore();
  // 计算进度百分比
  const percent = Math.min((currentAmount / requiredAmount) * 100, 100);
  
  // 验证输入数据
  if (currentAmount < 0 || requiredAmount <= 0) {
    return (
      <div className={`bg-white rounded-xl p-4 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm border border-gray-100 ${className || ''}`}>
        <div className="text-sm text-red-500 flex items-center gap-2">
          <TrendingUp className="w-4 h-4" />
          Invalid progress data
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-xl p-4 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm border border-gray-100 ${className || ''}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5" style={{ color: getThemeTextColor(theme) }} />
          <div>
            <h3 className="font-bold text-gray-900">VIP Progress</h3>
            <p className="text-xs text-gray-500">Current Level: {currentLevel}</p>
          </div>
        </div>
        {percent === 100 && (
          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
            Max Level
          </span>
        )}
      </div>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">{currentLevel}</span>
          {nextLevel && (
            <span className="text-sm text-gray-500">{nextLevel}</span>
          )}
        </div>
        <Progress value={percent} className="h-3" />
      </div>

      {/* Amount Display */}
      <div className="flex justify-between items-center text-sm">
        <div className="text-left">
          <div className="font-medium text-gray-900">
            ₱{currentAmount.toLocaleString()}
          </div>
          <div className="text-xs text-gray-500">Current Amount</div>
        </div>
        
        {nextLevel && (
          <div className="text-right">
            <div className="font-medium text-gray-900">
              ₱{requiredAmount.toLocaleString()}
            </div>
            <div className="text-xs text-gray-500">Required for {nextLevel}</div>
          </div>
        )}
      </div>

      {/* Progress Info */}
      {percent > 0 && percent < 100 && (
        <div className="mt-3 p-2 rounded-lg bg-gray-50">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium" style={{ color: getThemeTextColor(theme) }}>
              {percent.toFixed(1)}% Complete
            </span>
            <span style={{ color: getThemeTextColor(theme) }}>
              ₱{Math.max(0, requiredAmount - currentAmount).toLocaleString()} to go
            </span>
          </div>
        </div>
      )}

      {/* Next Level Info */}
      {nextLevel && (
        <div className="mt-3 p-2 bg-yellow-50 rounded-lg">
          <div className="flex items-center gap-2 text-xs">
            <Trophy className="w-3 h-3 text-yellow-600" />
            <span className="text-yellow-700">
              Reach {nextLevel} to unlock more benefits
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default VipProgress;