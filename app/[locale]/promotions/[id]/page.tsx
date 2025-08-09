"use client";
import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useLocale } from 'next-intl';
import { ChevronLeft, Share2, Eye, Heart, Clock3, Sparkles } from 'lucide-react';
import CheckInBoard from '@/components/promotions/CheckInBoard';
import GameCard from '@/components/games/GameCard';
import BackToTop from '@/components/common/BackToTop';
import { useTheme } from '@/contexts/ThemeContext';
import { getThemeStyle, getThemeGradientStyle, getThemeBgStyle } from '@/utils/themeColors';
import { useThemeStore } from '@/lib/themeStore';

const promoData = [
  {
    id: 'friday-cashback',
    title: 'Friday Cashback Day',
    desc: 'Double cashback for all players this Friday. VIPs enjoy extra rates!',
    banner: '/images/header/img/Friday.webp',
    endTime: Date.now() + 2 * 24 * 60 * 60 * 1000 + 3600 * 1000,
    btn: 'Join Now',
    link: '/register',
    rules: [
      'Promo is open to all registered users only.',
      'Cashback will be credited every Friday by 18:00 (GMT+8).',
      'VIP users enjoy higher cashback rates.',
      'Abuse of the promo will result in disqualification.',
      'General Terms & Conditions apply.'
    ]
  },
  {
    id: 'weekend-carnival',
    title: 'Weekend Carnival',
    desc: 'Play hot games on Saturday and Sunday to win extra bonuses!',
    banner: '/images/header/img/Saturday.webp',
    endTime: Date.now() + 3 * 24 * 60 * 60 * 1000,
    btn: 'Learn More',
    link: '/invite',
    rules: [
      'Promo valid every Saturday and Sunday.',
      'Play any slot or live game to participate.',
      'Bonuses will be credited within 24 hours after the event.',
      'Multiple accounts are not allowed.',
      'General Terms & Conditions apply.'
    ]
  },
  {
    id: 'high-roller',
    title: 'High Roller Exclusive',
    desc: 'Exclusive event for high rollers. Enjoy super high rebates and rewards.',
    banner: '/images/header/img/High-Roller.webp',
    endTime: Date.now() + 5 * 24 * 60 * 60 * 1000,
    btn: 'Upgrade Now',
    link: '/vip',
    rules: [
      'Only users with VIP 5 and above are eligible.',
      'Super high rebates will be credited every Monday.',
      'Contact your VIP manager for more details.',
      'General Terms & Conditions apply.'
    ]
  },
  {
    id: 'monday-signin',
    title: 'Monday Sign-in Bonus',
    desc: 'Log in every Monday to claim your sign-in bonus. Extra rewards for consecutive sign-ins.',
    banner: '/images/header/img/Monday.webp',
    endTime: Date.now() + 6 * 24 * 60 * 60 * 1000,
    btn: 'Sign In',
    link: '/rewards',
    rules: [
      'Sign in every Monday to receive a bonus.',
      'Consecutive sign-ins grant extra rewards.',
      'Bonuses are valid for 7 days.',
      'General Terms & Conditions apply.'
    ]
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
    rules: [
      {
        title: 'Promotion Period',
        icon: '📅',
        content: 'October 17th – December 31st, 2025'
      },
      {
        title: 'Eligibility',
        icon: '⭐',
        content: 'Players who have made a deposit and placed a total valid bet of at least ₱100. KYC is required.'
      },
      {
        title: 'Check-in Rule',
        icon: '📝',
        content: 'Any interruption to daily check-in will reset your progress to Day 1.'
      },
      {
        title: 'Bonus Withdrawal',
        icon: '🏦',
        content: 'After receiving the bonus, complete an additional 1x turnover of the bonus amount before withdrawal.'
      },
      {
        title: 'Other',
        icon: '📜',
        content: 'All rights reserved by King PH.'
      }
    ]
  },
  {
    id: 'evo-bet-win',
    title: 'EVO Bet & Win - ₱370M Rewards!',
    desc: 'Play Evolution games and win your share of ₱370 million in total rewards! Over 5,800 winners, weekly prize pool of ₱7.5 million. Bet more, win more!',
    banner: '/images/header/img/Wednesday.webp',
    endTime: new Date('2025-12-28').getTime(),
    btn: 'Join Now',
    link: '/register',
    categories: ['popular', 'limited', 'cashback', 'vip'],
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
      'Promo valid every Saturday and Sunday.',
      'Play any slot or live game to participate.',
      'Bonuses will be credited within 24 hours after the event.',
      'Multiple accounts are not allowed.',
      'General Terms & Conditions apply.'
    ]
  },
];

function getCountdown(endTime: number) {
  const { theme } = useThemeStore();
  const now = Date.now();
  let diff = Math.max(0, endTime - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff -= days * 1000 * 60 * 60 * 24;
  const hours = Math.floor(diff / (1000 * 60 * 60));
  diff -= hours * 1000 * 60 * 60;
  const minutes = Math.floor(diff / (1000 * 60));
  diff -= minutes * 1000 * 60;
  const seconds = Math.floor(diff / 1000);
  return { days, hours, minutes, seconds };
}

function isLoggedIn() {
  if (typeof window === 'undefined') return false;
  return !!localStorage.getItem('token');
}

export default function PromotionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const locale = useLocale();
  const promo = promoData.find(p => p.id === params.id);
  const [now, setNow] = useState(Date.now());
  const [showCopied, setShowCopied] = useState(false);
  const [views, setViews] = useState(Math.floor(1000 + Math.random() * 9000));
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(Math.floor(100 + Math.random() * 300));
  const [showAllGames, setShowAllGames] = useState(false);

  // 监听页面滚动，保存滚动位置
  useEffect(() => {
    const handleScroll = () => {
      sessionStorage.setItem('gamePageScrollPosition', window.scrollY.toString());
    };

    // 添加滚动监听器
    window.addEventListener('scroll', handleScroll);

    // 清理函数
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // 页面加载时恢复滚动位置 - 无感知恢复
  useEffect(() => {
    const savedScrollPosition = sessionStorage.getItem('gamePageScrollPosition');
    const returnUrl = sessionStorage.getItem('gamePageReturnUrl');
    
    console.log('Promotions - Saved Scroll Position:', savedScrollPosition);
    console.log('Promotions - Return URL:', returnUrl);
    console.log('Promotions - Current URL:', window.location.href);
    console.log('Promotions - Current Path:', window.location.pathname);
    
    // 检查当前页面是否是返回的目标页面
    const currentPath = window.location.pathname;
    const isReturnTarget = returnUrl && (
      returnUrl === window.location.href || 
      returnUrl === currentPath || 
      returnUrl === window.location.origin + currentPath ||
      returnUrl.includes('/promotions')
    );
    
    console.log('Promotions - Is Return Target:', isReturnTarget);
    
    // 只有当当前页面是返回的目标页面时才恢复滚动位置
    if (savedScrollPosition && isReturnTarget) {
      console.log('Promotions - Restoring scroll position to:', savedScrollPosition);
      
      const targetScrollPosition = parseInt(savedScrollPosition);
      
      // 立即设置滚动位置，避免用户看到滚动过程
      window.scrollTo(0, targetScrollPosition);
      
      // 等待页面渲染完成后再次确保滚动位置正确
      const ensureScrollPosition = () => {
        const currentScroll = window.scrollY;
        console.log('Promotions - Current scroll after immediate set:', currentScroll);
        console.log('Promotions - Target scroll:', targetScrollPosition);
        
        if (Math.abs(currentScroll - targetScrollPosition) > 10) {
          console.log('Promotions - Adjusting scroll position');
          window.scrollTo(0, targetScrollPosition);
        }
        
        // 清除sessionStorage数据，避免影响后续导航
        sessionStorage.removeItem('gamePageScrollPosition');
        sessionStorage.removeItem('gamePageReturnUrl');
        console.log('Promotions - Cleared sessionStorage');
      };
      
      // 多次检查确保滚动位置正确
      setTimeout(ensureScrollPosition, 100);
      setTimeout(ensureScrollPosition, 300);
      setTimeout(ensureScrollPosition, 600);
    }
  }, []);
  const supportedGames = [
    { name: 'Loot Box', cover: '/games/Live88/Loot_Box.jpg', providerName: 'Live88', providerLogo: '/providers/Live88.svg' },
    { name: 'Royal Riches Spanish Roulette', cover: '/games/Live88/Royal_Riches_Spanish_Roulette.jpg', providerName: 'Live88', providerLogo: '/providers/Live88.svg' },
    { name: 'Bosphorus Turkish Blackjack 1', cover: '/games/Live88/Bosphorus_Turkish_Blackjack_1.jpg', providerName: 'Live88', providerLogo: '/providers/Live88.svg' },
    { name: 'Baccarat High Roller 2', cover: '/games/Live88/Baccarat_High_Roller_2.jpg', providerName: 'Live88', providerLogo: '/providers/Live88.svg' },
    { name: 'Bosphorus Turkish Roulette', cover: '/games/Live88/Bosphorus_Turkish_Roulette.jpg', providerName: 'Live88', providerLogo: '/providers/Live88.svg' },
    { name: 'Speed Baccarat 1', cover: '/games/Live88/Speed_Baccarat_1.jpg', providerName: 'Live88', providerLogo: '/providers/Live88.svg' },
    { name: 'Blackjack B', cover: '/games/Live88/Blackjack_B.jpg', providerName: 'Live88', providerLogo: '/providers/Live88.svg' },
  ];
  
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  
  // 浏览量模拟递增
  useEffect(() => {
    const timer = setInterval(() => setViews(v => v + Math.floor(Math.random() * 3)), 3000);
    return () => clearInterval(timer);
  }, []);
  
  if (!promo) return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 pt-20 flex items-center justify-center">
      <div className="text-center">
        <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
          <span className="text-3xl">❌</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Promotion not found</h3>
        <p className="text-gray-500 text-sm">The promotion you're looking for doesn't exist</p>
      </div>
    </div>
  );
  
  const countdown = getCountdown(promo.endTime);
  
  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      // 保存当前页面信息用于返回时恢复滚动位置
      const currentUrl = window.location.href;
      const currentScrollPosition = window.scrollY;
      
      // 保存返回URL和滚动位置到sessionStorage
      sessionStorage.setItem('promotionsReturnUrl', currentUrl);
      sessionStorage.setItem('promotionsScrollPosition', currentScrollPosition.toString());
      
      router.push(`/${locale}/promotions`);
    }
  };
  
  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 1500);
    } catch {
      alert('Copy failed');
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Banner 区域 */}
      <div className="relative w-full h-64 sm:h-72 lg:h-80">
        <img 
          src={promo.banner} 
          alt={promo.title} 
          className="w-full h-full object-cover" 
        />
        {/* 渐变遮罩 */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        
        {/* 顶部操作栏 */}
        <div className="absolute top-0 left-0 w-full flex items-center justify-between px-4 pt-4 z-20">
          <button 
            onClick={handleBack} 
            className="bg-white/90 backdrop-blur-sm rounded-full p-2.5 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:bg-white transition-all duration-200 transform hover:scale-105"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
          <button 
            onClick={handleShare} 
            className="bg-white/90 backdrop-blur-sm rounded-full p-2.5 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:bg-white transition-all duration-200 transform hover:scale-105"
          >
            <Share2 className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        {/* 活动信息卡片 */}
        <div className="bg-white rounded-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] p-6 mb-6">
          {/* 浏览量和点赞 */}
          <div className="flex items-center justify-end gap-4 mb-4 text-gray-500 text-sm">
            <span className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {views.toLocaleString()}
            </span>
            <button 
              onClick={() => {
                setLiked(!liked);
                setLikes(liked ? likes - 1 : likes + 1);
              }}
              className={`flex items-center gap-1 transition-colors ${liked ? 'text-red-500' : ''}`}
            >
              <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
              {likes}
            </button>
          </div>

          {/* 标题 */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 leading-tight">
            {promo.title}
          </h1>

          {/* 描述 */}
          <p className="text-gray-600 text-sm sm:text-base mb-4 leading-relaxed">
            {promo.desc}
          </p>

          {/* 倒计时 */}
          <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 rounded-lg px-4 py-3">
            <Clock3 className="w-4 h-4 text-gray-400" />
            <span className="font-medium">
              {promo.id === 'daily-checkin-bonus' ? (
                'Valid until December 31, 2025'
              ) : promo.id === 'evo-bet-win' && promo.categories?.includes('longterm') ? (
                'Long Term Event'
              ) : (
                `Ends in: ${countdown.days}d ${countdown.hours}h ${countdown.minutes}m ${countdown.seconds}s`
              )}
            </span>
          </div>
        </div>

        {/* 签到活动嵌入签到模块 */}
        {promo.id === 'daily-checkin-bonus' && (
          <div className="mb-6">
            <CheckInBoard />
          </div>
        )}

        {/* EVO Bet & Win 活动专属内容 */}
        {promo.id === 'evo-bet-win' && (
          <>
            {/* 活动概览 */}
            <div className="bg-white rounded-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-yellow-500" />
                Event Overview
              </h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6">
                {promo.overview}
              </p>
              
              {/* 奖金表格 */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Prize Breakdown</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
                        <th className="px-4 py-3 font-bold text-gray-900 text-left">Qty</th>
                        <th className="px-4 py-3 font-bold text-gray-900 text-center">Bet Amount (PHP)</th>
                        <th className="px-4 py-3 font-bold text-gray-900 text-right">Max Prize (PHP)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {promo.prizeTable?.map((row, i) => (
                        <tr key={i} className={`border-b border-gray-100 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                          <td className="px-4 py-3 text-center font-medium">{row.quantity}</td>
                          <td className="px-4 py-3 text-center">{row.bet}</td>
                          <td className="px-4 py-3 text-right font-semibold text-green-600">{row.payout}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Join Now 按钮 */}
            <div className="mb-6">
              <button
                className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-500 to-yellow-400 text-white font-bold text-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl transition-all duration-300 transform hover:scale-105"
                onClick={() => {
                  if (!isLoggedIn()) {
                    router.push('/auth');
                  } else {
                    router.push(promo.link);
                  }
                }}
              >
                {promo.btn}
              </button>
            </div>

            {/* How It Works */}
            <div className="bg-white rounded-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span>🪙</span>
                How It Works
              </h2>
              <div className="space-y-4">
                {/* Promotion Period */}
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 flex items-start gap-3">
                  <span className="text-2xl">📅</span>
                  <div>
                    <div className="font-bold text-blue-600 mb-1">Promotion Period</div>
                    <div className="text-gray-800 text-sm">{promo.eventPeriod}</div>
                  </div>
                </div>

                {/* 其他规则 */}
                {[
                  { icon: '🎁', title: 'Claiming Prize', content: 'Go to the Promotion tab in EVO Lobby to get your Reward Game credits.' },
                  { icon: '💰', title: 'Reward Amount', content: 'You get 5x your prize as playable credits (e.g. win ₱550 → get ₱2,750 to play).' },
                  { icon: '🎮', title: 'Game Completion', content: 'Must finish all Reward Games to receive actual winnings.' },
                  { icon: '🔄', title: 'Future Promos', content: 'Winners stay eligible for next rounds.' },
                  { icon: '📢', title: 'Announcement', content: 'Winners posted within 3 working days after promo ends.' },
                  { icon: '⚠️', title: 'Changes', content: 'EVO may modify or cancel promo anytime without notice.' }
                ].map((rule, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-4 flex items-start gap-3">
                    <span className="text-2xl">{rule.icon}</span>
                    <div>
                      <div className="font-bold text-yellow-600 mb-1">{rule.title}</div>
                      <div className="text-gray-800 text-sm">{rule.content}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Leaderboard */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Top 500</h3>
                <div className="text-sm text-yellow-300 font-semibold">
                  Win ₱22,300 <span className="ml-1 text-orange-300">🏆</span>
                </div>
                <div className="text-xs text-gray-300">04h : 40m : 20s</div>
              </div>
              
              {/* Top 3 */}
              <div className="flex items-end justify-center gap-4 mb-6">
                {[1,2,3].map((rank, i) => (
                  <div key={rank} className={`flex-1 flex flex-col items-center ${rank===1?'scale-110 z-10':''}`}> 
                    <div className={`w-20 h-24 rounded-xl flex flex-col items-center justify-center ${rank===1?'bg-gradient-to-b from-yellow-300 to-yellow-500':'bg-gradient-to-b from-blue-200 to-blue-400'} shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] mb-2`}>
                      <div className="text-xs font-bold text-gray-900 mb-1">GAME ZONE</div>
                      <div className="text-2xl font-extrabold text-white mb-1">{rank}</div>
                      <div className="text-yellow-900 text-xs font-bold">₱{[1300,1000,800][i]}</div>
                      <div className="text-orange-400 text-xs font-bold flex items-center gap-1">🎫x2</div>
                    </div>
                    <div className="text-xs text-white font-bold">gp***{[18,27,37][i]}</div>
                    <div className="text-xs text-gray-300">{[262,260,259][i]}</div>
                  </div>
                ))}
              </div>
              
              {/* Table */}
              <div className="bg-gray-800 rounded-xl overflow-hidden">
                <div className="flex px-4 py-3 text-xs text-gray-400 font-bold border-b border-gray-700">
                  <div className="w-12">Rank</div>
                  <div className="flex-1">Player</div>
                  <div className="w-16 text-right">Points</div>
                  <div className="w-24 text-right">Rewards</div>
                </div>
                {[4,5,6,7,8,9,10].map((rank, i) => (
                  <div key={rank} className="flex px-4 py-3 text-xs text-gray-200 border-b border-gray-700 items-center">
                    <div className="w-12">{rank}</div>
                    <div className="flex-1 flex items-center gap-2">
                      <img src="/images/header/img/Wednesday.webp" className="w-6 h-6 rounded-full" />
                      gp***{[22,12,20,24,24,17,79][i]}
                    </div>
                    <div className="w-16 text-right">{258-i}</div>
                    <div className="w-24 text-right flex flex-col items-end">
                      <span>₱{rank<=5?500:250}</span>
                      <span className="text-orange-300">🎫x2</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Supported Games */}
            <div className="bg-white rounded-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] p-6 mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Supported Games</h3>
              <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide">
                {(showAllGames ? supportedGames : supportedGames.slice(0, 15)).map((game) => (
                  <div key={game.name} className="shrink-0">
                    <GameCard 
                      cover={game.cover}
                      providerLogo={game.providerLogo}
                      providerName={game.providerName}
                      className="w-[140px] h-[186px] sm:w-[160px] sm:h-[213px]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* 仅签到活动显示分组How It Works */}
        {promo.id === 'daily-checkin-bonus' && (
          <div className="bg-white rounded-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span>🪙</span>
              How It Works
            </h2>
            <div className="space-y-4">
              {Array.isArray(promo.rules) && promo.rules.map((rule, i) => (
                typeof rule === 'object' && rule !== null ? (
                  <div key={i} className="bg-gray-50 rounded-xl p-4 flex items-start gap-3">
                    <span className="text-2xl">{rule.icon}</span>
                    <div>
                      <div className="font-bold text-yellow-600 mb-1">{rule.title}</div>
                      <div className="text-gray-800 text-sm">{rule.content}</div>
                    </div>
                  </div>
                ) : null
              ))}
            </div>
          </div>
        )}

        {/* 分享提示 */}
        {showCopied && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-black/80 text-white text-sm rounded-lg px-4 py-2 z-50 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] animate-fadeIn">
            Link copied!
          </div>
        )}
      </div>
      
      <BackToTop />
    </div>
  );
} 