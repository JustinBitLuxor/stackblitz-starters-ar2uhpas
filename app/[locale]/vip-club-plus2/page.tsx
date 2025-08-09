'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const VipPage = () => {
  const router = useRouter();

  // TODO: 替换成真实登录状态判断逻辑
  const isLoggedIn = false;

  useEffect(() => {
    if (isLoggedIn) {
      router.push('/vip/dashboard');
    }
  }, [isLoggedIn]);

  return (
    <main className="max-w-[390px] mx-auto bg-white dark:bg-[#121212] min-h-screen text-[#111] dark:text-white px-4 pb-8">
      {/* Header */}
      <section className="text-center py-6 bg-gradient-to-br from-[#A259FF] to-[#FF774A] rounded-b-3xl text-white">
        <div className="text-2xl font-bold flex items-center justify-center gap-2">
          🏆 VIP Club
        </div>
        <p className="text-sm mt-1 opacity-90">Unlock exclusive rewards and perks</p>
        <button className="mt-4 px-6 py-2 bg-orange-400 rounded-full text-white font-semibold shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:scale-105 transition">
          Join Now
        </button>
      </section>

      {/* Tier Overview */}
      <section className="mt-6 bg-[#f8f8fa] dark:bg-[#1d1d1f] rounded-2xl px-4 py-5">
        <h2 className="text-lg font-bold mb-3">VIP Overview</h2>
        <div className="flex justify-between items-center mb-2">
          {['Bronze', 'Silver', 'Gold', 'Diamond', 'Royal'].map((tier, idx) => (
            <div key={tier} className="text-center text-xs">
              <div className="text-2xl">
                {idx === 0 && '🥉'}
                {idx === 1 && '🥈'}
                {idx === 2 && '💠'}
                {idx === 3 && '💎'}
                {idx === 4 && '👑'}
              </div>
              <div className="mt-1">{tier}</div>
            </div>
          ))}
        </div>
        <div className="text-center text-sm text-gray-500 dark:text-gray-400">
          Unlocks on <strong>15,000 XP</strong>
        </div>
      </section>

      {/* Rewards / Perks Tab (static for now) */}
      <section className="flex justify-center gap-2 text-sm font-medium mt-4 mb-2">
        <div className="bg-white dark:bg-[#2a2a2a] rounded-full px-4 py-1 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] text-purple-600">
          Rewards
        </div>
        <div className="text-gray-500 dark:text-gray-400 px-3 py-1">Perks</div>
      </section>

      {/* Cashback */}
      <section className="bg-[#f8f8fa] dark:bg-[#1d1d1f] rounded-2xl p-4 space-y-3">
        <div className="flex justify-between items-center">
          <div className="font-medium">Daily Cashback</div>
          <div className="font-bold text-sm">0.50 – 1.50%</div>
        </div>
        <div className="flex gap-2 text-xl">
          {['🎰', '🎡', '🎥', '🎱', '🃏', '👾', '🐟'].map((icon, i) => (
            <span key={i}>{icon}</span>
          ))}
        </div>
        <div className="text-xs text-gray-500 dark:text-gray-400">Next: Congrats!</div>
      </section>

      {/* Level-Up Bonus & Chest */}
      <section className="grid grid-cols-2 gap-3 mt-4">
        <div className="bg-[#f8f8fa] dark:bg-[#1d1d1f] rounded-2xl p-4">
          <div className="text-sm">Level-Up Bonus</div>
          <div className="text-xl font-bold mt-1">+₱3,000</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Next: Congrats</div>
          <div className="w-full h-2 bg-gray-300 dark:bg-gray-700 rounded-full mt-2">
            <div className="h-2 bg-purple-500 rounded-full w-[75%]" />
          </div>
        </div>
        <div className="bg-[#f8f8fa] dark:bg-[#1d1d1f] rounded-2xl p-4 flex flex-col items-center justify-center text-center">
          <div className="text-4xl mb-1">🪙</div>
          <div className="font-medium text-sm">Mission Chest</div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="mt-6 bg-[#f8f8fa] dark:bg-[#1d1d1f] rounded-2xl p-4">
        <p className="font-semibold text-center mb-3">Ready to unlock VIP perks?</p>
        <div className="flex justify-between items-center text-sm">
          <button className="bg-white dark:bg-[#2b2b2b] border border-gray-200 dark:border-gray-600 px-3 py-1.5 rounded-full">
            How do I join?
          </button>
          <button className="bg-purple-600 text-white px-4 py-1.5 rounded-full shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] font-medium">
            View Rewards
          </button>
        </div>
        <div className="text-xs text-center mt-3 text-gray-500 dark:text-gray-400">What perks do I get?</div>
      </section>
    </main>
  );
};

export default VipPage;
