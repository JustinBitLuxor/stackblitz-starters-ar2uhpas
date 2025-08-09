'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

interface VipTier {
  name: string;
  image: string;
  levels?: string;
  xpRange?: string;
  desc?: string;
  cashback?: Record<string, number>;
  upgradeCash?: number;
  chestRare?: number;
  weeklyLossRank?: boolean;
  xpRequired?: number;
  maxXP?: number | null;
}

const vipTiers: VipTier[] = [
  {
    name: 'Bronze',
    image: '/images/vip/bronze.png',
    levels: 'LV1 ~ LV5',
    xpRange: '0 XP ~ 1,999 XP',
    desc: 'Start your VIP journey with basic benefits.',
    cashback: { slots: 0.20, perya: 0.20, live: 0.15, bingo: 0.20, poker: 0.10, arcade: 0.20, fishing: 0.25 },
    upgradeCash: 0,
    chestRare: 0,
    weeklyLossRank: false,
    xpRequired: 0,
    maxXP: 1999,
  },
  {
    name: 'Silver',
    image: '/images/vip/silver.png',
    levels: 'LV6 ~ LV10',
    xpRange: '2,000 XP ~ 9,999 XP',
    desc: 'Get daily cashback and exclusive perks.',
    cashback: { slots: 0.40, perya: 0.35, live: 0.30, bingo: 0.35, poker: 0.15, arcade: 0.35, fishing: 0.45 },
    upgradeCash: 150,
    chestRare: 1/150,
    weeklyLossRank: false,
    xpRequired: 2000,
    maxXP: 9999,
  },
  {
    name: 'Gold',
    image: '/images/vip/gold.png',
    levels: 'LV11 ~ LV15',
    xpRange: '10,000 XP ~ 49,999 XP',
    desc: 'Enjoy higher cashback and VIP support.',
    cashback: { slots: 0.60, perya: 0.55, live: 0.45, bingo: 0.50, poker: 0.20, arcade: 0.55, fishing: 0.70 },
    upgradeCash: 600,
    chestRare: 1/120,
    weeklyLossRank: false,
    xpRequired: 10000,
    maxXP: 49999,
  },
  {
    name: 'Platinum',
    image: '/images/vip/platinum.png',
    levels: 'LV16 ~ LV20',
    xpRange: '50,000 XP ~ 199,999 XP',
    desc: 'Access premium rewards and weekly missions.',
    cashback: { slots: 0.80, perya: 0.75, live: 0.55, bingo: 0.65, poker: 0.25, arcade: 0.70, fishing: 0.90 },
    upgradeCash: 2500,
    chestRare: 1/100,
    weeklyLossRank: true,
    xpRequired: 50000,
    maxXP: 199999,
  },
  {
    name: 'Diamond',
    image: '/images/vip/diamond.png',
    levels: 'LV21 ~ LV25',
    xpRange: '200,000 XP ~ 599,999 XP',
    desc: 'Massive cashback, priority support and events.',
    cashback: { slots: 1.00, perya: 0.95, live: 0.70, bingo: 0.80, poker: 0.30, arcade: 0.85, fishing: 1.10 },
    upgradeCash: 6000,
    chestRare: 1/80,
    weeklyLossRank: true,
    xpRequired: 200000,
    maxXP: 599999,
  },
  {
    name: 'Royal',
    image: '/images/vip/royal.png',
    levels: 'LV26 ~ LV30',
    xpRange: '600,000 XP ~ 1,499,999 XP',
    desc: 'Exclusive VIP gifts and personal rewards.',
    cashback: { slots: 1.10, perya: 1.05, live: 0.85, bingo: 0.90, poker: 0.35, arcade: 0.95, fishing: 1.25 },
    upgradeCash: 20000,
    chestRare: 1/60,
    weeklyLossRank: true,
    xpRequired: 600000,
    maxXP: 1499999,
  },
  {
    name: 'King',
    image: '/images/vip/king.png',
    levels: 'LV31 ~ LV35',
    xpRange: '1,500,000 XP and above',
    desc: 'Top-tier benefits with personal VIP manager.',
    cashback: { slots: 1.20, perya: 1.15, live: 1.00, bingo: 1.00, poker: 0.50, arcade: 1.05, fishing: 1.40 },
    upgradeCash: 60000,
    chestRare: 1/40,
    weeklyLossRank: true,
    xpRequired: 1500000,
    maxXP: null,
  },
];

const glowColors: Record<string, string> = {
  Bronze: 'from-yellow-400 to-orange-500 ring-yellow-300/50',
  Silver: 'from-amber-400 to-amber-500 ring-amber-300/40',
  Gold: 'from-yellow-500 to-yellow-600 ring-yellow-400/50',
  Platinum: 'from-gray-400 to-gray-500 ring-gray-300/40',
  Diamond: 'from-blue-300 to-blue-500 ring-blue-300/30',
  Royal: 'from-indigo-500 to-blue-700 ring-indigo-400/40',
  King: 'from-red-500 to-yellow-400 ring-red-400/40',
};

const gameCategories = [
  { key: 'slots', name: 'Slots', icon: '🎰' },
  { key: 'perya', name: 'Perya', icon: '🎲' },
  { key: 'live', name: 'Live Casino', icon: '🎥' },
  { key: 'bingo', name: 'Bingo', icon: '🎯' },
  { key: 'poker', name: 'Poker', icon: '♠️' },
  { key: 'arcade', name: 'Arcade', icon: '🎮' },
  { key: 'fishing', name: 'Fishing', icon: '🎣' },
];

// 福利分层逻辑
const getTierCategory = (tierName: string): 'basic' | 'growth' | 'premium' => {
  if (['Bronze', 'Silver', 'Gold'].includes(tierName)) return 'basic';
  if (['Platinum', 'Diamond'].includes(tierName)) return 'growth';
  return 'premium';
};

export default function VipOverview() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const [dragDistance, setDragDistance] = useState(0);
  const [isClick, setIsClick] = useState(true);
  const [activeTab, setActiveTab] = useState<'rewards' | 'perks' | 'missions'>('rewards');
  const containerRef = useRef<HTMLDivElement>(null);
  const lastX = useRef(0);
  const lastTime = useRef(0);

  useEffect(() => {
    if (containerRef.current) {
      const container = containerRef.current;
      const items = container.querySelectorAll('.vip-card');
      const currentCard = items[currentIndex] as HTMLElement;
      if (currentCard) {
        const containerRect = container.getBoundingClientRect();
        const cardRect = currentCard.getBoundingClientRect();
        const offset = cardRect.left - containerRect.left - (container.clientWidth / 2) + (currentCard.offsetWidth / 2);
        container.scrollBy({ left: offset, behavior: 'smooth' });
      }
    }
  }, [currentIndex]);

  const handleStart = (clientX: number) => {
    setIsDragging(true);
    setIsClick(true);
    setStartX(clientX - (containerRef.current?.offsetLeft || 0));
    setScrollLeft(containerRef.current?.scrollLeft || 0);
    setDragDistance(0);
    lastX.current = clientX;
    lastTime.current = Date.now();
    setVelocity(0);
  };

  const handleMove = (clientX: number) => {
    if (!isDragging) return;
    const x = clientX - (containerRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    const distance = Math.abs(walk);
    setDragDistance(distance);
    
    // 增加拖拽距离阈值，避免轻微移动就判定为拖拽
    if (distance > 20) {
      setIsClick(false);
    }
    
    if (containerRef.current) containerRef.current.scrollLeft = scrollLeft - walk;
    const now = Date.now();
    const timeDiff = now - lastTime.current;
    if (timeDiff > 0) setVelocity((clientX - lastX.current) / timeDiff);
    lastX.current = clientX;
    lastTime.current = now;
  };

  const handleEnd = () => {
    setIsDragging(false);
    
    // 如果拖拽距离很小，认为是点击，不进行自动对齐
    if (dragDistance < 20) {
      setDragDistance(0);
      setIsClick(true);
      return;
    }
    
    if (containerRef.current) {
      const container = containerRef.current;
      const items = container.querySelectorAll('.vip-card');
      const containerRect = container.getBoundingClientRect();
      let closestIndex = currentIndex;
      let minDistance = Infinity;
      
      items.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const distance = Math.abs(centerX - (containerRect.left + container.clientWidth / 2));
        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = index;
        }
      });
      
      let targetIndex = closestIndex;
      
      // 只有在明确拖拽时才进行惯性滑动
      if (!isClick && Math.abs(velocity) > 0.3) {
        const direction = velocity > 0 ? -1 : 1;
        const nextIndex = currentIndex + direction;
        targetIndex = Math.max(0, Math.min(nextIndex, vipTiers.length - 1));
      } else {
        targetIndex = closestIndex;
      }
      
      targetIndex = Math.max(0, Math.min(targetIndex, vipTiers.length - 1));
      setCurrentIndex(targetIndex);
    }
    setDragDistance(0);
    setIsClick(true);
  };

  const handleCardClick = (index: number, event: React.MouseEvent) => {
    // 直接设置目标索引，不进行复杂的判断
    event.preventDefault();
    event.stopPropagation();
    console.log(`Clicked on ${vipTiers[index].name} (index: ${index})`);
    setCurrentIndex(index);
  };

  const currentTier = vipTiers[currentIndex];
  const tierCategory = getTierCategory(currentTier.name);

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">VIP Overview</h2>
      </div>

      <div
        ref={containerRef}
        className="relative overflow-hidden select-none"
        onMouseDown={(e) => handleStart(e.clientX)}
        onMouseMove={(e) => handleMove(e.clientX)}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={(e) => handleStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        onTouchEnd={handleEnd}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        <div className="flex gap-4 px-4 py-6">
          {vipTiers.map((tier, index) => {
            const isActive = index === currentIndex;
            const distance = Math.abs(index - currentIndex);
  return (
              <div
                key={tier.name}
                onClick={(e) => handleCardClick(index, e)}
                className={`vip-card flex-shrink-0 flex flex-col items-center cursor-pointer transition-all duration-300 ease-out hover:scale-105 active:scale-95 ${isActive ? 'scale-125 opacity-100 z-30' : distance === 1 ? 'scale-100 opacity-70 z-20' : 'scale-75 opacity-40 z-10'}`}
                style={{ width: '120px' }}
              >
                <div className={`relative w-20 h-20 rounded-full flex items-center justify-center mb-2 transition-all duration-300 ${isActive ? `bg-gradient-to-br ${glowColors[tier.name]} shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl ring-4` : 'bg-gray-200 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]'}`}>
                  {isActive && (
                    <>
                      <div className={`absolute inset-0 rounded-full blur-md animate-pulse opacity-60 bg-gradient-to-r ${glowColors[tier.name]}`} />
                      <div className={`absolute -inset-1 rounded-full blur-sm animate-ping opacity-30 bg-gradient-to-br ${glowColors[tier.name]}`} />
                    </>
                  )}
                  <Image
                    src={tier.image}
                    alt={tier.name}
                    width={48}
                    height={48}
                    className={`relative z-10 transition-all duration-300 ${isActive ? 'drop-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]' : 'grayscale'}`}
                  />
                </div>
                <span className={`text-sm font-medium transition-all duration-300 ${isActive ? 'text-gray-900 font-bold' : 'text-gray-600'}`}>{tier.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 详细信息展示区域 */}
      <div className="mt-4 px-4">
        <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm border border-gray-100 p-4 relative">
          <div className="flex items-start gap-3">
            {/* 等级图标 */}
            <div className="relative flex-shrink-0">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm border border-purple-100/30">
                <Image
                  src={vipTiers[currentIndex].image}
                  alt={vipTiers[currentIndex].name}
                  width={24}
                  height={24}
                  className="rounded-full"
                />
              </div>
              {/* 微妙的发光效果 */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-300 to-pink-300 blur-sm opacity-20"></div>
            </div>
            
            {/* 信息内容 */}
            <div className="flex-1 min-w-0 pr-16">
              {/* 等级名称和标签 */}
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-bold text-gray-900 truncate">
                  {vipTiers[currentIndex].name}
                </h3>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200/50">
                  {vipTiers[currentIndex].levels}
                </span>
              </div>
              
              {/* XP范围和描述 */}
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-2.5 bg-purple-400 rounded-full flex-shrink-0"></div>
                  <span className="text-xs text-gray-600 font-medium">
                    {vipTiers[currentIndex].xpRange}
                  </span>
                </div>
                <p className="text-xs text-gray-500 leading-tight whitespace-nowrap">
                  {vipTiers[currentIndex].desc}
                </p>
              </div>
            </div>
          </div>
          
          {/* 进度指示器 - 绝对定位到右上角 */}
          <div className="absolute top-4 right-4 flex flex-col items-end gap-1">
            <span className="text-xs text-gray-400 font-medium">
              {currentIndex + 1}/{vipTiers.length}
            </span>
            <div className="w-12 h-2.5 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
                style={{ 
                  width: `${((currentIndex + 1) / vipTiers.length) * 100}%` 
                }}
              ></div>
            </div>
          </div>
            </div>
      </div>

      {/* Rewards & Perks & Missions Tabs */}
      <div className="mt-4 px-4">
        {/* Tab 切换 */}
        <div className="flex bg-gray-100 rounded-lg p-1 mb-3">
          <button
            onClick={() => setActiveTab('rewards')}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all duration-200 ${
              activeTab === 'rewards'
                ? 'bg-white text-purple-600 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Rewards
          </button>
          <button
            onClick={() => setActiveTab('perks')}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all duration-200 ${
              activeTab === 'perks'
                ? 'bg-white text-purple-600 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Perks
          </button>
          <button
            onClick={() => setActiveTab('missions')}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all duration-200 ${
              activeTab === 'missions'
                ? 'bg-white text-purple-600 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Missions
          </button>
        </div>

        {/* Tab 内容 */}
        <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm border border-gray-100 p-4">
          {activeTab === 'rewards' ? (
            <div className="space-y-3">
              {/* 返水比例 */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Cashback Rates</h4>
                <div className="grid grid-cols-2 gap-2">
                  {gameCategories.map((category) => (
                    <div key={category.key} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{category.icon}</span>
                        <span className="text-xs text-gray-600">{category.name}</span>
                      </div>
                      <span className="text-xs font-semibold text-green-600">
                        {currentTier.cashback?.[category.key as keyof typeof currentTier.cashback]?.toFixed(1)}%
                      </span>
          </div>
        ))}
                </div>
              </div>

              {/* 升级奖励 */}
              {currentTier.upgradeCash && currentTier.upgradeCash > 0 && (
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border border-orange-100">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🎁</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Upgrade Bonus</p>
                      <p className="text-xs text-gray-600">One-time cash reward</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-orange-600">
                    ₱{currentTier.upgradeCash.toLocaleString()}
                  </span>
                </div>
              )}

              {/* 稀有宝箱 */}
              {currentTier.chestRare && currentTier.chestRare > 0 && (
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">📦</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Rare Chest</p>
                      <p className="text-xs text-gray-600">Drop rate</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-purple-600">
                    1/{Math.round(1/currentTier.chestRare)}
                  </span>
                </div>
              )}

              {/* 等级礼包 */}
              {tierCategory === 'growth' || tierCategory === 'premium' ? (
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg border border-pink-100">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🎀</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Level Gifts</p>
                      <p className="text-xs text-gray-600">Birthday & festival rewards</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-pink-600">Available</span>
                </div>
              ) : (
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🎀</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-500">Level Gifts</p>
                      <p className="text-xs text-gray-400">Unlock at Platinum</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-gray-400">Locked</span>
                </div>
              )}
            </div>
          ) : activeTab === 'perks' ? (
            <div className="space-y-3">
              {/* 周亏损榜 */}
              {currentTier.weeklyLossRank && (
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🏆</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Weekly Loss Rank</p>
                      <p className="text-xs text-gray-600">Top 50 rewards</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-blue-600">Available</span>
                </div>
              )}

              {/* 专属经理 */}
              {tierCategory === 'premium' ? (
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">👨‍💼</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Personal Manager</p>
                      <p className="text-xs text-gray-600">24/7 Telegram support</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-green-600">Available</span>
                </div>
              ) : (
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">👨‍💼</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-500">Personal Manager</p>
                      <p className="text-xs text-gray-400">Unlock at Diamond</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-gray-400">Locked</span>
                </div>
              )}

              {/* 优先提现 */}
              {tierCategory === 'premium' ? (
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-100">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">⚡</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Priority Withdrawal</p>
                      <p className="text-xs text-gray-600">5-30 min fast lane</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-yellow-600">Available</span>
                </div>
              ) : (
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">⚡</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-500">Priority Withdrawal</p>
                      <p className="text-xs text-gray-400">Unlock at Diamond</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-gray-400">Locked</span>
                </div>
              )}

              {/* 高额限额 */}
              {currentTier.name === 'Royal' || currentTier.name === 'King' ? (
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-100">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">💎</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">High Limits</p>
                      <p className="text-xs text-gray-600">Deposit/withdrawal limits ↑</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-indigo-600">Available</span>
                </div>
              ) : (
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">💎</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-500">High Limits</p>
                      <p className="text-xs text-gray-400">Unlock at Royal</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-gray-400">Locked</span>
                </div>
              )}

              {/* 线下豪礼 */}
              {currentTier.name === 'Royal' || currentTier.name === 'King' ? (
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg border border-red-100">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🎪</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">VIP Events</p>
                      <p className="text-xs text-gray-600">Travel, gifts & exclusive events</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-red-600">Available</span>
                </div>
              ) : (
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🎪</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-500">VIP Events</p>
                      <p className="text-xs text-gray-400">Unlock at Royal</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-gray-400">Locked</span>
                </div>
              )}

              {/* 客服优先 */}
              <div className="flex items-center justify-between p-3 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg border border-teal-100">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🎧</span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Priority Support</p>
                    <p className="text-xs text-gray-600">7×24 dedicated service</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-teal-600">Available</span>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {/* 每日任务 */}
              <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100">
                <div className="flex items-center gap-2">
                  <span className="text-lg">📅</span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Daily Missions</p>
                    <p className="text-xs text-gray-600">Complete tasks for XP rewards</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-green-600">Available</span>
              </div>

              {/* 周任务 */}
              <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
                <div className="flex items-center gap-2">
                  <span className="text-lg">📊</span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Weekly Missions</p>
                    <p className="text-xs text-gray-600">Bigger rewards, longer challenges</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-blue-600">Available</span>
              </div>

              {/* 邀请任务 */}
              <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100">
                <div className="flex items-center gap-2">
                  <span className="text-lg">👥</span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Invite Friends</p>
                    <p className="text-xs text-gray-600">Earn XP for each referral</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-purple-600">Available</span>
              </div>

              {/* 节日任务 */}
              <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border border-orange-100">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🎉</span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Festival Events</p>
                    <p className="text-xs text-gray-600">Special seasonal missions</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-orange-600">Available</span>
              </div>

              {/* 返利加成Buff */}
              <div className="flex items-center justify-between p-3 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg border border-amber-100">
                <div className="flex items-center gap-2">
                  <span className="text-lg">⭐</span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Achievement Buffs</p>
                    <p className="text-xs text-gray-600">+0.1%~0.3% cashback bonus</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-amber-600">Available</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
