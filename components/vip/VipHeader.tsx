// ✅ components/vip/VipHeader.tsx
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Crown } from 'lucide-react';
import { useTheme } from '@/theme/ThemeProvider';

interface VipHeaderProps {
  title?: string;
  showBackButton?: boolean;
  onBack?: () => void;
}

const VipHeader: React.FC<VipHeaderProps> = ({
  title = 'VIP Club',
  showBackButton = true,
  onBack
}) => {
  const router = useRouter();
  const { theme } = useTheme();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#A259FF] to-[#FF774A] text-white px-6 py-12">
      <div className="max-w-[430px] mx-auto">
        {/* 左侧：返回按钮 */}
        {showBackButton ? (
          <button
            onClick={handleBack}
            className="p-2 text-white hover:text-gray-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : (
          <div className="w-10"></div>
        )}

        {/* 中间：VIP标题 */}
        <div className="flex items-center gap-2 mt-4">
          <Crown className="w-8 h-8 text-yellow-300" />
          <span className="text-3xl font-bold">{title}</span>
        </div>

        {/* 副标题 */}
        <p className="text-sm mt-1 opacity-90">
          Unlock exclusive rewards and perks
        </p>

        {/* Join Now 按钮 */}
        <button className="mt-6 px-6 py-3 bg-orange-400 rounded-full text-white font-semibold shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:scale-105 transition">
          Join Now
        </button>
      </div>
    </div>
  );
};

export default VipHeader;
