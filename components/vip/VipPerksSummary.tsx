// ✅ components/vip/VipPerksSummary.tsx
'use client';

import React from 'react';
import { Gift, Clock, Crown } from 'lucide-react';

interface VipPerksSummaryProps {
  dailyRebate?: number;
  weeklyRebate?: number;
  levelGiftStatus?: 'available' | 'claimed' | 'locked';
}

const VipPerksSummary: React.FC<VipPerksSummaryProps> = ({ 
  dailyRebate = 0.5, 
  weeklyRebate = 2.0, 
  levelGiftStatus = 'available' 
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'text-green-600';
      case 'claimed':
        return 'text-gray-500';
      case 'locked':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'available':
        return 'Available';
      case 'claimed':
        return 'Claimed';
      case 'locked':
        return 'Locked';
      default:
        return 'Unknown';
    }
  };

  return (
    <section className="mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Your VIP Perks</h2>
      <div className="space-y-4">
        {/* Daily Rebate */}
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Clock className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Daily Rebate</h3>
                <p className="text-sm text-gray-600">{dailyRebate}% cashback</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-lg font-bold text-green-600">{dailyRebate}%</span>
              <p className="text-xs text-gray-500">Daily</p>
            </div>
          </div>
        </div>

        {/* Weekly Rebate */}
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Gift className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Weekly Bonus</h3>
                <p className="text-sm text-gray-600">{weeklyRebate}% extra bonus</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-lg font-bold text-blue-600">{weeklyRebate}%</span>
              <p className="text-xs text-gray-500">Weekly</p>
            </div>
          </div>
        </div>

        {/* Level Gift */}
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <Crown className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Level Gift</h3>
                <p className="text-sm text-gray-600">Exclusive level rewards</p>
              </div>
            </div>
            <div className="text-right">
              <span className={`text-sm font-medium ${getStatusColor(levelGiftStatus)}`}>
                {getStatusText(levelGiftStatus)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VipPerksSummary; 