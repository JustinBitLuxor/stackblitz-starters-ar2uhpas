'use client';

import React from 'react';
import { VipLevel } from '@/data/vip/benefits';
import { ChevronRight, Star, Heart, Trophy } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { getThemeStyle, getThemeGradientStyle, getThemeBgStyle } from '@/utils/themeColors';
import { useThemeStore } from '@/lib/themeStore';
import { getThemeTextColor } from '@/utils/themeColors';

interface VipTierCardProps {
  level: VipLevel;
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
}

const VipTierCard: React.FC<VipTierCardProps> = ({
  level,
  isActive = false,
  onClick,
  className
}) => {
  const { theme } = useThemeStore();
  const baseClasses = "bg-white rounded-xl p-4 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm border border-gray-100";
  const activeClasses = isActive ? "bg-purple-50 border-purple-200" : "";
  const clickClasses = onClick ? "cursor-pointer hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition-all" : "";
  const allClasses = `${baseClasses} ${activeClasses} ${clickClasses} ${className || ''}`.trim();

  return (
    <div 
      className={allClasses}
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{level.icon}</span>
          <div>
            <h3 className="font-bold text-gray-900">{level.name}</h3>
            <p className="text-xs text-gray-500">Level {level.level}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold" style={{ color: getThemeTextColor(theme) }}>{level.cashback_rate}%</div>
          <div className="text-xs text-gray-500">Cashback</div>
        </div>
      </div>
      
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600">₱{level.requiredAmount.toLocaleString()}</span>
        <div className="flex items-center gap-1 text-yellow-600">
          <Trophy className="w-4 h-4" />
          <span className="text-xs">{level.achievement}</span>
        </div>
      </div>

      {/* 显示菲律宾专属福利 */}
      <div className="mt-3 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1 mb-2">
          <Heart className="w-3 h-3 text-red-500" />
          <span className="text-xs text-gray-600">Philippine Exclusive</span>
        </div>
        <div className="space-y-1">
          {level.philippine_benefits.slice(0, 2).map((benefit, index) => (
            <div key={index} className="flex items-center gap-1">
              <Star className="w-2 h-2 text-yellow-500" />
              <span className="text-xs text-gray-600">{benefit}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VipTierCard; 