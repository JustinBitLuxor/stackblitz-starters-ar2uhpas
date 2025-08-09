"use client";
import PromoCard from '@/components/promotions/PromoCard';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useTheme } from '@/theme/ThemeProvider';
import { useLocale } from 'next-intl';
import { Gift, Sparkles, TrendingUp } from 'lucide-react';

const categories = [
  { key: 'popular', label: 'Popular', icon: '🔥' },
  { key: 'welcome', label: 'Welcome', icon: '🎁' },
  { key: 'longterm', label: 'Long Term', icon: '📅' },
  { key: 'cashback', label: 'Cashback', icon: '💰' },
  { key: 'limited', label: 'Limited', icon: '⚡' },
  { key: 'vip', label: 'VIP', icon: '👑' },
];

const promoData = [
  {
    id: 'evo-bet-win',
    title: 'EVO Bet & Win - ₱370M Rewards!',
    desc: 'Play Evolution games and win your share of ₱370 million in total rewards! Over 5,800 winners, weekly prize pool of ₱7.5 million. Bet more, win more!',
    banner: '/images/header/img/Wednesday.webp',
    endTime: new Date('2025-12-28').getTime(),
    btn: 'Join Now',
    link: '/register',
    categories: ['popular', 'longterm', 'limited', 'cashback', 'vip'],
    eventPeriod: 'January 6, 2025 - December 28, 2025 (UTC+0)',
    overview: 'The Reward Drop winners are based on the players who wager in any Evolution & First Person Baccarat, Evolution & First Person Roulette, Crazy Time, Funky Time and Lightning Storm during the event period. With a massive prize pool of ₱37,500,000 and a total of 5,826 prizes up for grabs, players have the chance to win big - weekly prize pool of ₱7,500,000!',
    prizeTable: [
      { quantity: 1, bet: '1,500,000', payout: '300,000' },
      { quantity: 1, bet: '750,000', payout: '150,000' },
      { quantity: 1, bet: '360,000', payout: '72,000' },
      { quantity: 1, bet: '240,000', payout: '48,000' },
      { quantity: 3, bet: '150,000', payout: '30,000' },
      { quantity: 5, bet: '90,000', payout: '18,000' },
      { quantity: 100, bet: '30,000', payout: '6,000' },
      { quantity: 250, bet: '15,000', payout: '3,000' },
      { quantity: 1000, bet: '9,000', payout: '1,800' },
      { quantity: 1500, bet: '6,000', payout: '1,200' },
      { quantity: 3000, bet: '3,000', payout: '600' },
    ],
    rules: [
      {
        title: 'Claiming Prize',
        icon: '🎁',
        content: 'Go to the "Promotion" tab in EVO Lobby to get your Reward Game credits.'
      },
      {
        title: 'Reward Amount',
        icon: '💰',
        content: 'You get 5x your prize as playable credits (e.g. win ₱550 → get ₱2,750 to play).'
      },
      {
        title: 'Game Completion',
        icon: '🎮',
        content: 'Must finish all Reward Games to receive actual winnings.'
      },
      {
        title: 'Future Promos',
        icon: '🔄',
        content: 'Winners stay eligible for next rounds.'
      },
      {
        title: 'Announcement',
        icon: '📢',
        content: 'Winners posted within 3 working days after promo ends.'
      },
      {
        title: 'Changes',
        icon: '⚠️',
        content: 'EVO may modify or cancel promo anytime without notice.'
      },
    ]
  },
  {
    id: 'weekend-carnival',
    title: 'Weekend Carnival',
    desc: 'Play hot games on Saturday and Sunday to win extra bonuses!',
    banner: '/images/header/img/Saturday.webp',
    endTime: Date.now() + 3 * 24 * 60 * 60 * 1000,
    link: '/invite',
    btn: 'Learn More',
    categories: ['popular', 'limited'],
  },
  {
    id: 'high-roller',
    title: 'High Roller Exclusive',
    desc: 'Exclusive event for high rollers. Enjoy super high rebates and rewards.',
    banner: '/images/header/img/High-Roller.webp',
    endTime: Date.now() + 5 * 24 * 60 * 60 * 1000,
    link: '/vip',
    btn: 'Upgrade Now',
    categories: ['vip', 'popular', 'cashback'],
  },
  {
    id: 'daily-checkin-bonus',
    title: 'Daily Check-in: Get ₱580 Bonus!',
    desc: 'Check in daily and get up to ₱580 in bonuses! Deposit, bet, and claim your reward every day.',
    banner: '/images/header/img/Sunday.webp',
    endTime: new Date('2025-12-31').getTime(),
    btn: 'Check In Now',
    link: '/rewards',
    categories: ['popular', 'welcome', 'longterm'],
  },
];

export default function PromotionsPage() {
  const { theme } = useTheme();
  const router = useRouter();
  const locale = useLocale();
  const [activeTab, setActiveTab] = useState('popular');
  const filteredPromos = promoData.filter(p => p.categories.includes(activeTab));
  
  return (
    <div className="min-h-screen bg-white pt-14 pb-20">
      {/* 页面标题区域 */}
      <div className="px-4 mb-6 pt-4">
        <div className="bg-[#F4F4F4] rounded-2xl p-4 mb-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Promotions</h1>
              <p className="text-gray-600 text-sm">Discover amazing bonuses and rewards</p>
            </div>
          </div>
          
          {/* 统计信息 */}
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-2 bg-gray-50 rounded-lg">
              <div className="text-lg font-bold text-blue-600">4</div>
              <div className="text-xs text-blue-500">Active Promos</div>
            </div>
            <div className="text-center p-2 bg-gray-50 rounded-lg">
              <div className="text-lg font-bold text-green-600">₱370M</div>
              <div className="text-xs text-green-500">Total Rewards</div>
            </div>
            <div className="text-center p-2 bg-gray-50 rounded-lg">
              <div className="text-lg font-bold text-purple-600">5.8K</div>
              <div className="text-xs text-purple-500">Winners</div>
            </div>
          </div>
        </div>
      </div>

      {/* 分类标签 */}
      <div className="px-4 mb-4">
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-2 min-w-max">
            {categories.map(cat => (
              <button
                key={cat.key}
                className={`
                  px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200
                  transform hover:scale-105
                  ${activeTab === cat.key 
                    ? 'text-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]' 
                    : 'bg-[#F4F4F4] text-gray-600 hover:bg-gray-200'
                  }
                `}
                style={activeTab === cat.key ? { background: 'var(--theme-gradient)' } : undefined}
                onClick={() => setActiveTab(cat.key)}
              >
                <span className="mr-1">{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 活动列表 */}
      <div className="px-4">
        {filteredPromos.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">🎁</span>
            </div>
            <h3 className="text-base font-semibold text-gray-900 mb-1">No promotions available</h3>
            <p className="text-gray-500 text-sm">Check back later for new exciting offers</p>
          </div>
        ) : (
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {filteredPromos.map((promo) => (
              <div
                key={promo.id}
                className="cursor-pointer transition-all duration-200 hover:scale-105"
                onClick={() => {
                  // 保存当前页面信息用于返回时恢复滚动位置
                  const currentUrl = window.location.href;
                  const currentScrollPosition = window.scrollY;
                  
                  // 保存返回URL和滚动位置到sessionStorage
                  sessionStorage.setItem('promotionDetailReturnUrl', currentUrl);
                  sessionStorage.setItem('promotionDetailScrollPosition', currentScrollPosition.toString());
                  
                  router.push(`/${locale}/promotions/${promo.id}`);
                }}
              >
                <PromoCard {...promo} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
