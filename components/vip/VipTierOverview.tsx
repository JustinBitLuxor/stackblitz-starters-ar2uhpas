// ✅ components/vip/VipTierOverview.tsx
'use client';

import React, { useState } from 'react';
import { Crown, Star, Diamond, Gift, Clock, Zap } from 'lucide-react';

interface VipTierOverviewProps {
  currentTier?: {
    name: string;
    level: number;
    progress: number;
    nextTier: string;
    benefits: string[];
  };
}

const VipTierOverview: React.FC<VipTierOverviewProps> = ({
  currentTier = {
    name: "Gold",
    level: 3,
    progress: 75,
    nextTier: "Platinum",
    benefits: [
      "Daily 0.5% rebate",
      "Weekly 2% bonus",
      "Priority withdrawals",
      "Dedicated support",
      "Exclusive promotions",
      "Higher limits"
    ]
  }
}) => {
  const [showAllBenefits, setShowAllBenefits] = useState(false);

  const tiers = [
    { name: "Bronze", color: "text-orange-600", bgColor: "bg-orange-100", icon: Crown },
    { name: "Silver", color: "text-gray-600", bgColor: "bg-gray-100", icon: Star },
    { name: "Gold", color: "text-yellow-600", bgColor: "bg-yellow-100", icon: Crown },
    { name: "Platinum", color: "text-blue-600", bgColor: "bg-blue-100", icon: Diamond },
    { name: "Diamond", color: "text-purple-600", bgColor: "bg-purple-100", icon: Diamond },
    { name: "Royal", color: "text-red-600", bgColor: "bg-red-100", icon: Crown }
  ];

  const currentTierData = tiers.find(tier => tier.name === currentTier.name);

  return (
    <section className="mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Your VIP Tier</h2>
      
      {/* Current Tier Card */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 text-white mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Crown className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold">{currentTier.name} Level {currentTier.level}</h3>
              <p className="text-white/80 text-sm">Progress to {currentTier.nextTier}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{currentTier.progress}%</div>
            <p className="text-xs text-white/80">Complete</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-white/20 rounded-full h-3 mb-4">
          <div 
            className="bg-white h-3 rounded-full transition-all duration-300"
            style={{ width: `${currentTier.progress}%` }}
          />
        </div>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <Gift className="w-5 h-5 mx-auto mb-1 text-white" />
            <p className="text-xs text-white/80">Daily Rebate</p>
          </div>
          <div>
            <Clock className="w-5 h-5 mx-auto mb-1 text-white" />
            <p className="text-xs text-white/80">Priority Support</p>
          </div>
          <div>
            <Zap className="w-5 h-5 mx-auto mb-1 text-white" />
            <p className="text-xs text-white/80">Fast Withdrawals</p>
          </div>
        </div>
      </div>

      {/* Benefits List */}
      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-3">Your Benefits</h3>
        <div className="space-y-2">
          {currentTier.benefits.slice(0, showAllBenefits ? undefined : 3).map((benefit, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-sm text-gray-700">{benefit}</span>
            </div>
          ))}
          {currentTier.benefits.length > 3 && (
            <button
              onClick={() => setShowAllBenefits(!showAllBenefits)}
              className="text-sm text-purple-600 font-medium mt-2"
            >
              {showAllBenefits ? 'Show Less' : `Show ${currentTier.benefits.length - 3} More`}
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default VipTierOverview; 