'use client';

import React, { useEffect, useState } from 'react';

interface TournamentBannerProps {
  background: string;
  name: string;
  endTime: string | number | Date;
  status?: string;
  rank?: number;
  reward?: string;
  topN?: number;
  onShowMore?: () => void;
}

function getCountdown(endTime: string | number | Date) {
  const now = new Date().getTime();
  const end = new Date(endTime).getTime();
  let diff = Math.max(0, end - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff -= days * 1000 * 60 * 60 * 24;
  const hours = Math.floor(diff / (1000 * 60 * 60));
  diff -= hours * 1000 * 60 * 60;
  const minutes = Math.floor(diff / (1000 * 60));
  diff -= minutes * 1000 * 60;
  const seconds = Math.floor(diff / 1000);
  return { days, hours, minutes, seconds };
}

export default function TournamentBanner({ background, name, endTime, status = 'Active', rank = 10, reward = '5,000 USDT', topN = 10, onShowMore }: TournamentBannerProps) {
  const [countdown, setCountdown] = useState(getCountdown(endTime));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setCountdown(getCountdown(endTime));
    }, 1000);
    return () => clearInterval(timer);
  }, [endTime]);

  return (
    <div className="relative w-full h-[150px] sm:h-[170px] md:h-[190px] rounded-xl overflow-hidden shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] mb-2">
      <img src={background} alt={name} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/15 to-transparent pointer-events-none" />
      <div className="absolute top-0 right-0 p-3">
        <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-black/50 backdrop-blur-sm">
          <span className="inline-block w-2 h-2 rounded-full bg-green-500" />
          <span className="text-green-400 text-xs font-medium">Active</span>
        </div>
      </div>
      {/* 内容区块 */}
      <div className="absolute left-4 right-4 bottom-4 flex flex-col gap-1">
        {/* 赛事名和排名 */}
        <div className="flex items-center gap-2">
          <span className="text-white text-base font-semibold">{name}</span>
          <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded font-medium">#{rank}</span>
        </div>
        {/* 倒计时 */}
        <div className="flex items-center gap-1 mt-0.5">
          <div className="flex items-end gap-0.5">
            <span className="text-white text-sm font-semibold leading-none">{mounted ? String(countdown.days).padStart(2, '0') : '--'}</span>
            <span className="text-[10px] text-white/80">D</span>
          </div>
          <span className="text-white/60 text-sm font-semibold">:</span>
          <div className="flex items-end gap-0.5">
            <span className="text-white text-sm font-semibold leading-none">{mounted ? String(countdown.hours).padStart(2, '0') : '--'}</span>
            <span className="text-[10px] text-white/80">H</span>
          </div>
          <span className="text-white/60 text-sm font-semibold">:</span>
          <div className="flex items-end gap-0.5">
            <span className="text-white text-sm font-semibold leading-none">{mounted ? String(countdown.minutes).padStart(2, '0') : '--'}</span>
            <span className="text-[10px] text-white/80">M</span>
          </div>
          <span className="text-white/60 text-sm font-semibold">:</span>
          <div className="flex items-end gap-0.5">
            <span className="text-white text-sm font-semibold leading-none">{mounted ? String(countdown.seconds).padStart(2, '0') : '--'}</span>
            <span className="text-[10px] text-white/80">S</span>
          </div>
        </div>
        {/* TopN和奖励 */}
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-yellow-400 text-sm">🏅</span>
          <span className="text-white text-xs font-medium">Top {topN}</span>
          <span className="text-yellow-400 text-sm">🏆</span>
          <span className="text-white text-xs font-medium">{reward}</span>
        </div>
        {/* Show More 按钮 */}
        <div className="mt-1">
          <button
            className="bg-orange-500 hover:bg-orange-600 text-white text-xs font-medium px-4 py-1.5 rounded-lg transition-colors"
            onClick={onShowMore}
          >
            Show More
          </button>
        </div>
      </div>
    </div>
  );
} 