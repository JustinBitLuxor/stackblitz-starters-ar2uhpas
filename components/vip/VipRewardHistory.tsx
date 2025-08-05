// ✅ components/vip/VipRewardHistory.tsx
'use client';

import React from 'react';
import { Gift, Clock, TrendingUp } from 'lucide-react';

interface VipRewardHistoryProps {
  records?: Array<{
    id: string;
    type: string;
    amount: string;
    date: string;
    status: 'completed' | 'pending' | 'failed';
  }>;
}

const VipRewardHistory: React.FC<VipRewardHistoryProps> = ({ 
  records = [
    {
      id: '1',
      type: 'Daily Rebate',
      amount: '₱1,250',
      date: '2024-01-15',
      status: 'completed'
    },
    {
      id: '2',
      type: 'Weekly Bonus',
      amount: '₱5,000',
      date: '2024-01-14',
      status: 'completed'
    },
    {
      id: '3',
      type: 'Level Gift',
      amount: '₱10,000',
      date: '2024-01-13',
      status: 'pending'
    },
    {
      id: '4',
      type: 'VIP Bonus',
      amount: '₱2,500',
      date: '2024-01-12',
      status: 'completed'
    }
  ]
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100';
      case 'failed':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'pending':
        return 'Pending';
      case 'failed':
        return 'Failed';
      default:
        return 'Unknown';
    }
  };

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Reward History</h2>
        <TrendingUp className="w-5 h-5 text-gray-500" />
      </div>
      
      <div className="space-y-3">
        {records.map((record) => (
          <div key={record.id} className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Gift className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{record.type}</h3>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3 text-gray-400" />
                    <span className="text-xs text-gray-500">{record.date}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-gray-900">{record.amount}</div>
                <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(record.status)}`}>
                  {getStatusText(record.status)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default VipRewardHistory; 