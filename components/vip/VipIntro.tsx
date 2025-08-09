// ✅ components/vip/VipIntro.tsx
'use client';

import React from 'react';
import { Crown, Star, Gift } from 'lucide-react';
import { useRouter } from 'next/navigation';

const VipIntro: React.FC = () => {
  const router = useRouter();

  const handleJoinVip = () => {
    router.push('/auth');
  };

  return (
    <section className="mb-8 relative -mx-4 -mt-6">
      <div className="relative rounded-none p-6 text-white pb-12 overflow-hidden">
        {/* 背景图片 */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/images/header/img/High-Roller.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        
        {/* 蒙层 - 确保文字可读性 */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/80 to-pink-600/80"></div>
        
        {/* 内容 */}
        <div className="relative z-10">
          <div className="text-center mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Crown className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Welcome to VIP Club</h2>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <Star className="w-5 h-5 text-white" />
              </div>
              <p className="text-xs text-white/90">Exclusive Benefits</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <Gift className="w-5 h-5 text-white" />
              </div>
              <p className="text-xs text-white/90">Daily Rewards</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <Crown className="w-5 h-5 text-white" />
              </div>
              <p className="text-xs text-white/90">VIP Status</p>
            </div>
          </div>
        </div>
      </div>

      {/* Join VIP Club 按钮 - 优化宽度和样式 */}
      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
        <button 
          onClick={handleJoinVip}
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl hover:scale-105 active:scale-95"
        >
          <Crown className="w-4 h-4" />
          Join VIP Club
        </button>
      </div>
    </section>
  );
};

export default VipIntro; 