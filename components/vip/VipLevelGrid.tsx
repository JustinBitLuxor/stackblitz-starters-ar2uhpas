// ✅ components/vip/VipLevelGrid.tsx
'use client';

import React from 'react';
import { Crown, Star, Diamond } from 'lucide-react';

const VipLevelGrid: React.FC = () => {
  const levels = [
    {
      id: 1,
      name: "Bronze",
      icon: Crown,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
      requirement: "₱10K",
      members: "5,234"
    },
    {
      id: 2,
      name: "Silver",
      icon: Star,
      color: "text-gray-600",
      bgColor: "bg-gray-100",
      requirement: "₱50K",
      members: "3,456"
    },
    {
      id: 3,
      name: "Gold",
      icon: Crown,
      color: "text-yellow-600",
      bgColor: "bg-yellow-100",
      requirement: "₱100K",
      members: "2,123"
    },
    {
      id: 4,
      name: "Platinum",
      icon: Diamond,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      requirement: "₱500K",
      members: "1,234"
    },
    {
      id: 5,
      name: "Diamond",
      icon: Diamond,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      requirement: "₱1M",
      members: "567"
    },
    {
      id: 6,
      name: "Royal",
      icon: Crown,
      color: "text-red-600",
      bgColor: "bg-red-100",
      requirement: "₱5M",
      members: "123"
    }
  ];

  return (
    <section className="mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">VIP Levels</h2>
      <div className="grid grid-cols-2 gap-4">
        {levels.map((level) => (
          <div key={level.id} className="bg-white rounded-lg p-4 border border-gray-200 text-center">
            <div className={`w-12 h-12 mx-auto mb-3 rounded-full ${level.bgColor} flex items-center justify-center`}>
              <level.icon className={`w-6 h-6 ${level.color}`} />
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-1">{level.name}</h3>
            <p className="text-xs text-gray-600 mb-2">Requirement: {level.requirement}</p>
            <p className="text-xs text-gray-500">{level.members} members</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default VipLevelGrid; 