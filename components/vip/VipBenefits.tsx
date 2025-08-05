// ✅ components/vip/VipBenefits.tsx
'use client';

import React from 'react';
import { Crown, Gift, Star, Zap, Shield, Heart } from 'lucide-react';

interface VipBenefitsProps {
  benefits?: Array<{
    id: number;
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    color: string;
  }>;
}

const VipBenefits: React.FC<VipBenefitsProps> = ({
  benefits = [
    {
      id: 1,
      title: "Exclusive Bonuses",
      description: "Higher welcome bonuses and daily rewards",
      icon: Crown,
      color: "text-yellow-600"
    },
    {
      id: 2,
      title: "Faster Withdrawals",
      description: "Priority processing for all withdrawals",
      icon: Zap,
      color: "text-green-600"
    },
    {
      id: 3,
      title: "Dedicated Support",
      description: "24/7 VIP customer service team",
      icon: Heart,
      color: "text-red-600"
    },
    {
      id: 4,
      title: "Personal Manager",
      description: "Your own VIP account manager",
      icon: Star,
      color: "text-purple-600"
    },
    {
      id: 5,
      title: "Special Promotions",
      description: "Exclusive events and tournaments",
      icon: Gift,
      color: "text-blue-600"
    },
    {
      id: 6,
      title: "Higher Limits",
      description: "Increased betting and withdrawal limits",
      icon: Shield,
      color: "text-orange-600"
    }
  ]
}) => {
  return (
    <section className="mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">VIP Benefits</h2>
      <div className="grid grid-cols-2 gap-4">
        {benefits.map((benefit) => (
          <div key={benefit.id} className="bg-white rounded-lg p-4 border border-gray-200 text-center">
            <div className={`w-12 h-12 mx-auto mb-3 rounded-full bg-gray-100 flex items-center justify-center`}>
              <benefit.icon className={`w-6 h-6 ${benefit.color}`} />
            </div>
            <h3 className="font-semibold text-gray-900 text-sm mb-1">{benefit.title}</h3>
            <p className="text-xs text-gray-600 leading-relaxed">{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default VipBenefits; 