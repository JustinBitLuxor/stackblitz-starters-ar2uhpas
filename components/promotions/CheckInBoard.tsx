"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useLocale } from 'next-intl';

const checkinConfig = [
  { day: 1, reward: 5 },
  { day: 2, reward: 5 },
  { day: 3, reward: 5 },
  { day: 4, reward: 5 },
  { day: 5, reward: 5 },
  { day: 6, reward: 5 },
  { day: 7, reward: 20, milestone: true },
  { day: 8, reward: 10 },
  { day: 9, reward: 10 },
  { day: 10, reward: 10 },
  { day: 11, reward: 10 },
  { day: 12, reward: 10 },
  { day: 13, reward: 10 },
  { day: 14, reward: 50, milestone: true },
  { day: 15, reward: 10 },
  { day: 16, reward: 10 },
  { day: 17, reward: 10 },
  { day: 18, reward: 10 },
  { day: 19, reward: 10 },
  { day: 20, reward: 10 },
  { day: 21, reward: 100, milestone: true },
  { day: 22, reward: 20 },
  { day: 23, reward: 20 },
  { day: 24, reward: 20 },
  { day: 25, reward: 20 },
  { day: 26, reward: 20 },
  { day: 27, reward: 20 },
  { day: 28, reward: 200, milestone: true },
];

export default function CheckInBoard() {
  const router = useRouter();
  const locale = useLocale();
  const { isLoggedIn } = useAuth();
  // 假设已签到天数可从后端获取，这里用本地state模拟
  const [checkedDays, setCheckedDays] = useState(3); // 例如已连续签到3天
  const today = checkedDays + 1;

  const handleCheckIn = () => {
    if (!isLoggedIn) {
      // 保存当前页面信息用于返回时恢复滚动位置
      const currentUrl = window.location.href;
      const currentScrollPosition = window.scrollY;
      
      // 保存返回URL和滚动位置到sessionStorage
      sessionStorage.setItem('authReturnUrl', currentUrl);
      sessionStorage.setItem('authScrollPosition', currentScrollPosition.toString());
      
      router.push(`/${locale}/auth?mode=otp`);
      return;
    }
    setCheckedDays(d => Math.min(d + 1, checkinConfig.length));
  };

  return (
    <div className="bg-white rounded-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] p-4 mt-4 mb-8 max-w-[430px] mx-auto">
      <div className="flex items-center justify-between mb-3">
        <div className="font-bold text-lg flex items-center gap-2">⭐ Daily Check-in <span className="text-xs text-yellow-500">{checkedDays}/28</span></div>
        <button className="text-gray-400 hover:text-gray-700 text-2xl font-bold" onClick={() => router.back()}>×</button>
      </div>
      <div className="grid grid-cols-7 gap-2 mb-4">
        {checkinConfig.map((item, idx) => {
          const isChecked = idx < checkedDays;
          const isToday = idx === checkedDays;
          const isLocked = idx > checkedDays;
          const isMilestone = !!item.milestone;
          return (
            <div
              key={item.day}
              className={`relative flex flex-col items-center justify-center rounded-lg h-14 text-xs font-bold transition-all
                ${isMilestone ? 'bg-gradient-to-br from-yellow-100 to-yellow-300 text-yellow-700 border-2 border-yellow-400 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]' :
                  isChecked ? 'bg-green-100 text-green-600' :
                  isToday ? 'bg-gray-100 text-gray-400 border-2 border-gray-300 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]' :
                  'bg-gray-100 text-gray-400'}
                ${isLocked ? 'opacity-60' : ''}`}
            >
              <div className="absolute top-1 left-1 text-[10px] font-semibold text-gray-400">Day {item.day}</div>
              <div className="text-lg font-extrabold">{item.reward}</div>
              <div className="text-[10px]">PHP</div>
              {isMilestone && <div className="absolute -top-2 -right-2 bg-yellow-400 text-white text-[10px] px-1 rounded shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">Milestone</div>}
              {isChecked && <div className="absolute bottom-1 right-1 text-green-500 text-xs">✓</div>}
              {isLocked && <div className="absolute inset-0 flex items-center justify-center"><span className="text-2xl">🔒</span></div>}
            </div>
          );
        })}
      </div>
      <button
        className={`w-full py-3 rounded-xl font-bold text-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition
          ${today <= checkinConfig.length ? 'bg-gradient-to-r from-purple-500 to-yellow-400 text-white ' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
        onClick={handleCheckIn}
        disabled={today > checkinConfig.length}
      >
        {today <= checkinConfig.length ? (isLoggedIn() ? 'Check In Now' : 'Login to Check In') : 'All Rewards Claimed'}
      </button>
      <div className="text-xs text-gray-400 text-center mt-2">Sign in every day to unlock milestone rewards on Day 7, 14, 21, 28!</div>
    </div>
  );
} 