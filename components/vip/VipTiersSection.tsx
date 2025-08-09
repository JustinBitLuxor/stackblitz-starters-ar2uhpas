'use client';

import React, { useState } from 'react';
import { vipTiers } from '@/data/vip/benefits';
import { useVip } from '@/hooks/useVip';
import VipLevelCarousel from './VipLevelCarousel';
import { useThemeStore } from '@/lib/themeStore';
import { getThemeTextColor } from '@/utils/themeColors';

interface VipTiersSectionProps {
  className?: string;
}

const VipTiersSection: React.FC<VipTiersSectionProps> = ({ className = '' }) => {
  const { isLoggedIn } = useVip();
  const { theme } = useThemeStore();
  const [activeIndex, setActiveIndex] = useState(0);

  const handleActiveIndexChange = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <div className={className}>
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900">
          VIP Tiers ({activeIndex + 1}/{vipTiers.length})
        </h3>
      </div>

      {/* VIP Level Carousel - For unlogged users */}
      {!isLoggedIn && (
        <VipLevelCarousel 
          tiers={vipTiers}
          onActiveIndexChange={handleActiveIndexChange}
        />
      )}

      {/* VIP Tier Overview - For logged-in users */}
      {isLoggedIn && (
        <div className="space-y-4">
          {vipTiers.map((tier, index) => (
            <div key={tier.tier_name}>
              <div className="bg-white rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm border border-gray-100 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{tier.icon}</span>
                    <div>
                      <h4 className="font-bold text-gray-900">{tier.tier_name}</h4>
                      <p className="text-xs text-gray-500">
                        Level {tier.tier_levels[0]} - {tier.tier_levels[1]}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold" style={{ color: getThemeTextColor(theme) }}>{tier.base_benefits.cashback_rate}%</div>
                    <div className="text-xs text-gray-500">Cashback</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default VipTiersSection; 