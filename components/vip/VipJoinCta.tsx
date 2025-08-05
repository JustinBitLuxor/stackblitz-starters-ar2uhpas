// ✅ components/vip/VipJoinCta.tsx
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Crown, ArrowRight, Gift, Star } from 'lucide-react';

interface VipJoinCtaProps {
  className?: string;
}

const VipJoinCta: React.FC<VipJoinCtaProps> = ({ className = '' }) => {
  const router = useRouter();

  const handleJoinVip = () => {
    // 可以跳转到注册页面或显示注册弹窗
    router.push('/auth');
  };

  return (
    <section className={`mb-8 ${className}`}>
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 text-white">
        <div className="text-center mb-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <Crown className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-xl font-bold mb-2">Ready to Join VIP?</h2>
          <p className="text-white/90 text-sm mb-4">
            Start your VIP journey today and unlock exclusive benefits
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Gift className="w-4 h-4 text-white" />
            <span className="text-xs text-white/90">Welcome Bonus</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-white" />
            <span className="text-xs text-white/90">Daily Rewards</span>
          </div>
        </div>

        <button
          onClick={handleJoinVip}
          className="w-full bg-white text-orange-600 py-3 px-6 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
        >
          Join VIP Now
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};

export default VipJoinCta; 