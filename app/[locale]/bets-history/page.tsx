"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronDown, Filter, Calendar, X, Check, FileText, Wallet, Trophy, Gift, Clock, Target, Gamepad2, Trophy as TrophyIcon, Users, Ticket, Search, Zap, Heart, Shield, Dice1, Crown, Star } from "lucide-react";
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/theme/ThemeProvider';
import { useLocale } from 'next-intl';

// 全局CSS样式 - 修复日期选择器的中文显示问题
const dateInputStyles = `
  input[type="date"]::-webkit-calendar-picker-indicator {
    filter: invert(1);
    opacity: 0.6;
    cursor: pointer;
  }
  input[type="date"]::-webkit-calendar-picker-indicator:hover {
    opacity: 1;
  }
  input[type="date"] {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  }
`;

// 页面类型选项
const pageTypes = [
  {
    id: 'bet-history',
    label: 'Bet History',
    icon: FileText
  },
  {
    id: 'funds',
    label: 'Funds (Transaction)',
    icon: Wallet
  },
  {
    id: 'game-win-loss',
    label: 'Game Win-loss',
    icon: Trophy
  },
  {
    id: 'promo-received',
    label: 'Promo Received',
    icon: Gift
  }
];

// 游戏厂商选项
const gameProviders = [
  {
    id: 'all',
    label: 'All Providers',
    icon: Target,
    logo: null
  },
  {
    id: 'pragmatic-play',
    label: 'Pragmatic Play',
    icon: Gamepad2,
    logo: '/providers/Pragmatic_Play.svg'
  },
  {
    id: 'microgaming',
    label: 'Microgaming',
    icon: Gamepad2,
    logo: '/providers/Microgaming.svg'
  },
  {
    id: 'betradar',
    label: 'Betradar',
    icon: Target,
    logo: '/providers/Betradar.svg'
  },
  {
    id: 'betsoft',
    label: 'Betsoft',
    icon: Gamepad2,
    logo: '/providers/Betsoft.svg'
  },
  {
    id: 'bgaming',
    label: 'Bgaming',
    icon: Gamepad2,
    logo: '/providers/Bgaming.svg'
  },
  {
    id: 'endorphina',
    label: 'Endorphina',
    icon: Gamepad2,
    logo: '/providers/Endorphina.svg'
  },
  {
    id: 'hacksaw-gaming',
    label: 'Hacksaw Gaming',
    icon: Gamepad2,
    logo: '/providers/Hacksaw_Gaming.svg'
  },
  {
    id: 'thunderkick',
    label: 'Thunderkick',
    icon: Gamepad2,
    logo: '/providers/Thunderkick.svg'
  },
  {
    id: 'push-gaming',
    label: 'Push Gaming',
    icon: Gamepad2,
    logo: '/providers/Push_Gaming.svg'
  },
  {
    id: 'relax-gaming',
    label: 'Relax Gaming',
    icon: Gamepad2,
    logo: '/providers/Relax_Gaming.svg'
  },
  {
    id: 'pgsoft',
    label: 'PGSoft',
    icon: Gamepad2,
    logo: '/providers/PGSoft.svg'
  },
  {
    id: 'cq9',
    label: 'CQ9',
    icon: Gamepad2,
    logo: '/providers/CQ9.svg'
  },
  {
    id: 'jili-games',
    label: 'Jili Games',
    icon: Gamepad2,
    logo: '/providers/Jili_Games.svg'
  },
  {
    id: 'jdb-gaming',
    label: 'JDB Gaming',
    icon: Gamepad2,
    logo: '/providers/JDB_Gaming.svg'
  },
  {
    id: 'spribe',
    label: 'Spribe',
    icon: Gamepad2,
    logo: '/providers/Spribe.svg'
  },
  {
    id: 'volent',
    label: 'VoltEnt',
    icon: Gamepad2,
    logo: '/providers/VoltEnt.svg'
  },
  {
    id: 'booming-games',
    label: 'Booming Games',
    icon: Gamepad2,
    logo: '/providers/Booming_Games.svg'
  },
  {
    id: 'spinomenal',
    label: 'Spinomenal',
    icon: Gamepad2,
    logo: '/providers/Spinomenal.svg'
  },
  {
    id: 'fantasma',
    label: 'Fantasma',
    icon: Gamepad2,
    logo: '/providers/Fantasma.svg'
  },
  {
    id: 'amusnet',
    label: 'Amusnet',
    icon: Gamepad2,
    logo: '/providers/Amusnet.svg'
  },
  {
    id: 'novomatic',
    label: 'Novomatic',
    icon: Gamepad2,
    logo: '/providers/Novomatic.svg'
  },
  {
    id: 'playson',
    label: 'Playson',
    icon: Gamepad2,
    logo: '/providers/Playson.svg'
  },
  {
    id: 'onetouch',
    label: 'OneTouch',
    icon: Gamepad2,
    logo: '/providers/OneTouch.svg'
  },
  {
    id: 'live88',
    label: 'Live88',
    icon: Users,
    logo: '/providers/Live88.svg'
  },
  {
    id: 'live-solutions',
    label: 'Live Solutions',
    icon: Users,
    logo: '/providers/Live_Solutions.svg'
  },
  {
    id: 'king-midas',
    label: 'KingMidas',
    icon: Users,
    logo: '/providers/KingMidas.svg'
  },
  {
    id: 'creedroomz',
    label: 'Creedroomz',
    icon: Users,
    logo: '/providers/Creedroomz.svg'
  }
];

// 动态生成投注记录数据
const generateBetRecords = () => {
  const now = new Date();
  const records = [];
  
  // 游戏厂商和游戏配置
  const gameConfigs = [
    { provider: 'pragmatic-play', games: ['Sweet Bonanza', 'Gates of Olympus', 'Wolf Gold', 'The Dog House', 'Book of Dead'] },
    { provider: 'microgaming', games: ['Thunderstruck II', 'Immortal Romance', 'Avalon', 'Break da Bank', 'Lucky Leprechaun'] },
    { provider: 'betradar', games: ['Football Match', 'Basketball Game', 'Tennis Match', 'Cricket Match', 'Baseball Game'] },
    { provider: 'betsoft', games: ['Good Girl Bad Girl', 'Sugar Pop', 'Vegas Night', 'At the Copa', 'A Night in Paris'] },
    { provider: 'bgaming', games: ['Alien Fruits', 'All Lucky Clovers', 'Aztec Magic', 'Book of Fortune', 'Crazy Monkey'] },
    { provider: 'endorphina', games: ['100 Zombies', '2016 Hit Slot', '2023 Hit Slot', 'Achilles', 'Alchymedes'] },
    { provider: 'hacksaw-gaming', games: ['2 Wild 2 Die', '8 Bit Quest', 'Age of Seth', 'Alien Fruits', 'Aztec Gems'] },
    { provider: 'thunderkick', games: ['Baron Bloodmore', 'Birds on a Wire', 'Cosmic Charms', 'Dragon Horn', 'Esqueleto Mariachi'] },
    { provider: 'push-gaming', games: ['Fat Banker', 'Fat Rabbit', 'Fat Santa', 'Fat Spy', 'Fat Turkey'] },
    { provider: 'relax-gaming', games: ['Money Train', 'Snake Arena', 'Temple Tumble', 'Wild Chapo', 'Zombie Carnival'] },
    { provider: 'pgsoft', games: ['Fortune Tiger', 'Mahjong Ways', 'Sweet Bonanza', 'Gates of Olympus', 'Aztec Gems'] },
    { provider: 'cq9', games: ['5 Boxing', '5 God Beasts', '6 Toros', '7 Lucky Gods', '8 Dragons'] },
    { provider: 'jili-games', games: ['3 Coin Treasures', '3 Lucky Piggy', '3 Pot Dragons', '5 Dragons', '7 Fortune'] },
    { provider: 'jdb-gaming', games: ['Banana Saga', 'Beauty And The Kingdom', 'Big Three Dragons', 'Dragon Tiger', 'Fortune Dragon'] },
    { provider: 'spribe', games: ['Aviator', 'Crash', 'Dice', 'Plinko', 'Tower'] },
    { provider: 'volent', games: ['Alien Digger', 'Anubis Obelisk', 'Book of Eye', 'Dragon\'s Fire', 'Egyptian Fortune'] },
    { provider: 'booming-games', games: ['64 Gold Coins Hold and Win', 'Bamboo Wilds', 'Bang Bang Reloaded', 'Cash Patrol', 'Dragon\'s Throne'] },
    { provider: 'spinomenal', games: ['1001 Nights of Riches', '24 Stars Dream', 'Aphrodite\'s Fortune', 'Book of Fortune', 'Dragon\'s Pearl'] },
    { provider: 'fantasma', games: ['1001 Nights of Riches', '24 Stars Dream', 'Aphrodite\'s Fortune', 'Book of Fortune', 'Dragon\'s Pearl'] },
    { provider: 'amusnet', games: ['10 Bulky Fruits', '10 Burning Heart', '10 Glossy Hot', '20 Burning Hot', '40 Burning Hot'] },
    { provider: 'novomatic', games: ['10 Devils Hotfire', '10 Super Clover', '20 Mega Hotfire', '40 Super Hot', 'Book of Ra'] },
    { provider: 'playson', games: ['Age of Gods', 'Gladiator', 'Iron Man', 'The Matrix', 'King Kong'] },
    { provider: 'onetouch', games: ['Andar Bahar', 'Angels and Demons', 'Baccarat 3D', 'Blackjack 3D', 'Roulette 3D'] },
    { provider: 'live88', games: ['Andar Bahar Live', 'Baccarat Live', 'Blackjack Live', 'Roulette Live', 'Poker Live'] },
    { provider: 'live-solutions', games: ['Asian Baccarat', 'Classic Baccarat', 'Classic Blackjack', 'European Roulette', 'American Roulette'] },
    { provider: 'king-midas', games: ['32 Cards', 'Almighty Greek', 'Andar Bahar', 'Baccarat', 'Blackjack'] },
    { provider: 'creedroomz', games: ['Arabic Roulette', 'Baccarat', 'Richie Wheel', 'Roulette', 'Blackjack'] }
  ];
  
  // 生成过去30天的投注记录
  for (let i = 0; i < 30; i++) {
    const date = new Date(now);
    date.setDate(now.getDate() - i);
    
    // 随机选择一个游戏厂商和游戏
    const gameConfig = gameConfigs[Math.floor(Math.random() * gameConfigs.length)];
    const gameTitle = gameConfig.games[Math.floor(Math.random() * gameConfig.games.length)];
    
    // 随机生成投注金额 (10-1000)
    const betAmount = Math.floor(Math.random() * 990) + 10;
    
    // 随机生成赔率 (1.5-5.0)
    const odds = (Math.random() * 3.5 + 1.5).toFixed(2);
    
    // 随机生成输赢金额 (-betAmount 到 betAmount*2)
    const winLoss = Math.floor(Math.random() * (betAmount * 3)) - betAmount;
    const isWin = winLoss > 0;
    
    // 随机生成状态
    const statusOptions = ['won', 'lost', 'pending', 'cancelled'];
    const status = statusOptions[Math.floor(Math.random() * statusOptions.length)];
    
    // 生成时间 (随机小时和分钟)
    const hours = Math.floor(Math.random() * 24);
    const minutes = Math.floor(Math.random() * 60);
    const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    
    // 格式化日期
    const dateString = date.toISOString().split('T')[0];
    const fullDate = `${dateString} ${timeString}`;
    
    // 生成订单号
    const orderId = `BET-${dateString.replace(/-/g, '')}-${(i + 1).toString().padStart(3, '0')}`;
    
    records.push({
      id: i + 1,
      provider: gameConfig.provider,
      gameTitle,
      betAmount,
      odds,
      winLoss,
      currency: '₽',
      status,
      date: fullDate,
      orderId,
      isWin
    });
  }
  
  return records;
};

// 投注记录数据 - 动态生成
const betRecords = generateBetRecords();

// 投注状态选项
const statusOptions = [
  {
    id: 'all',
    label: 'All Status',
    color: 'text-gray-600'
  },
  {
    id: 'won',
    label: 'Won',
    color: 'text-green-600'
  },
  {
    id: 'lost',
    label: 'Lost',
    color: 'text-red-600'
  },
  {
    id: 'pending',
    label: 'Pending',
    color: 'text-yellow-600'
  },
  {
    id: 'cancelled',
    label: 'Cancelled',
    color: 'text-gray-500'
  }
];

export default function BetsHistoryPage() {
  const router = useRouter();
  const locale = useLocale();
  const { user, isLoggedIn, isLoading } = useAuth();
  const { colorMode } = useTheme();
  
  // 页面状态
  const [selectedPageType, setSelectedPageType] = useState('bet-history');
  const [showPageTypeModal, setShowPageTypeModal] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('1-week');
  const [showPeriodModal, setShowPeriodModal] = useState(false);
  const [showCustomDateModal, setShowCustomDateModal] = useState(false);
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');
  const [selectedProvider, setSelectedProvider] = useState('all');
  const [showProviderModal, setShowProviderModal] = useState(false);
  const [providerSearchTerm, setProviderSearchTerm] = useState('');
  const [selectedBetRecord, setSelectedBetRecord] = useState<any>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // 时间周期选项
  const timePeriods = [
    {
      id: '1-week',
      label: '1 week',
      dateRange: '27.07.2025 - 02.08.2025',
      icon: Calendar
    },
    {
      id: '2-weeks',
      label: '2 weeks',
      dateRange: '20.07.2025 - 02.08.2025',
      icon: Calendar
    },
    {
      id: '1-month',
      label: '1 month',
      dateRange: '04.07.2025 - 02.08.2025',
      icon: Calendar
    },
    {
      id: 'custom',
      label: 'Select period',
      dateRange: 'Period from 04.07.2025 - 02.08.2025',
      icon: Calendar
    }
  ];

  // 获取当前选中的时间周期和游戏厂商
  const currentPeriod = timePeriods.find(p => p.id === selectedPeriod) || timePeriods[0];
  const currentProvider = gameProviders.find(p => p.id === selectedProvider) || gameProviders[0];

  // 检查登录状态
  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      router.push('/auth?mode=password');
    }
  }, [isLoggedIn, isLoading, router]);

  // 获取当前选中的页面类型
  const currentPageType = pageTypes.find(p => p.id === selectedPageType) || pageTypes[0];

  // 处理页面类型选择
  const handlePageTypeSelect = (pageTypeId: string) => {
    setSelectedPageType(pageTypeId);
    setShowPageTypeModal(false);
    
    // 根据页面类型跳转到对应路由
    switch (pageTypeId) {
      case 'bet-history':
        router.push(`/${locale}/bets-history`);
        break;
      case 'funds':
        router.push(`/${locale}/transactions/funds`);
        break;
      case 'game-win-loss':
        router.push(`/${locale}/transactions/game-win-loss`);
        break;
      case 'promo-received':
        router.push(`/${locale}/transactions/promo-received`);
        break;
      default:
        router.push(`/${locale}/transactions/funds`);
    }
  };

  // 过滤投注记录
  const filteredBetRecords = betRecords.filter(record => {
    // 按状态过滤
    if (selectedStatus !== 'all' && record.status !== selectedStatus) {
      return false;
    }
    
    // 按游戏厂商过滤
    if (selectedProvider !== 'all' && record.provider !== selectedProvider) {
      return false;
    }
    
    // 按时间周期过滤
    if (selectedPeriod) {
      const recordDate = new Date(record.date);
      const now = new Date();
      
      let startDate: Date;
      let endDate: Date = now;
      
      switch (selectedPeriod) {
        case '1-week':
          startDate = new Date(now);
          startDate.setDate(now.getDate() - 7);
          break;
        case '2-weeks':
          startDate = new Date(now);
          startDate.setDate(now.getDate() - 14);
          break;
        case '1-month':
          startDate = new Date(now);
          startDate.setMonth(now.getMonth() - 1);
          break;
        case 'custom':
          if (customStartDate && customEndDate) {
            startDate = new Date(customStartDate);
            endDate = new Date(customEndDate);
            endDate.setHours(23, 59, 59, 999); // 设置为当天结束时间
          } else {
            return true; // 如果没有设置自定义日期，显示所有
          }
          break;
        default:
          return true; // 默认显示所有
      }
      
      // 检查记录日期是否在选定范围内
      if (recordDate < startDate || recordDate > endDate) {
        return false;
      }
    }
    
    return true;
  });

  // 获取状态颜色
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'won':
        return 'text-green-700 bg-green-100';
      case 'lost':
        return 'text-red-700 bg-red-100';
      case 'pending':
        return 'text-yellow-700 bg-yellow-100';
      case 'cancelled':
        return 'text-gray-600 bg-gray-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  // 获取游戏厂商图标
  const getProviderIcon = (provider: string) => {
    const providerConfig = gameProviders.find(p => p.id === provider);
    
    if (providerConfig?.logo) {
      return (
        <Image
          src={providerConfig.logo}
          alt={providerConfig.label}
          width={20}
          height={20}
          className="w-5 h-5"
        />
      );
    }
    
    // 如果没有logo，使用默认图标
    switch (provider) {
      case 'pragmatic-play':
      case 'microgaming':
      case 'betsoft':
      case 'bgaming':
      case 'endorphina':
      case 'hacksaw-gaming':
      case 'thunderkick':
      case 'push-gaming':
      case 'relax-gaming':
      case 'pgsoft':
      case 'cq9':
      case 'jili-games':
      case 'jdb-gaming':
      case 'spribe':
      case 'volent':
      case 'booming-games':
      case 'spinomenal':
      case 'fantasma':
      case 'amusnet':
      case 'novomatic':
      case 'playson':
      case 'onetouch':
        return <Dice1 className="w-5 h-5 text-purple-600" />; // 老虎机 - 骰子图标
      case 'live88':
      case 'live-solutions':
      case 'king-midas':
      case 'creedroomz':
        return <Crown className="w-5 h-5 text-green-600" />; // 真人娱乐 - 皇冠图标
      case 'betradar':
        return <Target className="w-5 h-5 text-blue-600" />; // 体育博彩 - 靶心图标
      default:
        return <Dice1 className="w-5 h-5 text-gray-600" />;
    }
  };

  // 获取游戏分类图标
  const getGameTypeIcon = (provider: string) => {
    // 根据游戏厂商确定游戏分类
    switch (provider) {
      case 'pragmatic-play':
      case 'microgaming':
      case 'betsoft':
      case 'bgaming':
      case 'endorphina':
      case 'hacksaw-gaming':
      case 'thunderkick':
      case 'push-gaming':
      case 'relax-gaming':
      case 'pgsoft':
      case 'cq9':
      case 'jili-games':
      case 'jdb-gaming':
      case 'spribe':
      case 'volent':
      case 'booming-games':
      case 'spinomenal':
      case 'fantasma':
      case 'amusnet':
      case 'novomatic':
      case 'playson':
      case 'onetouch':
        return <Dice1 className="w-5 h-5 text-purple-600" />; // 老虎机 - 骰子图标
      case 'live88':
      case 'live-solutions':
      case 'king-midas':
      case 'creedroomz':
        return <Crown className="w-5 h-5 text-green-600" />; // 真人娱乐 - 皇冠图标
      case 'betradar':
      case 'sportradar':
        return <Target className="w-5 h-5 text-blue-600" />; // 体育博彩 - 靶心图标
      default:
        return <Dice1 className="w-5 h-5 text-gray-600" />;
    }
  };

  // 投注记录卡片组件
  const BetRecordCard = ({ record }: { record: any }) => {
    // 获取游戏厂商显示名称
    const getProviderName = (provider: string) => {
      const providerConfig = gameProviders.find(p => p.id === provider);
      return providerConfig ? providerConfig.label : provider;
    };

    return (
      <div 
        className="p-4 rounded-xl transition-all duration-200 bg-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm border border-gray-100 cursor-pointer hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:border-gray-200 active:scale-[0.98]"
        onClick={() => {
          setSelectedBetRecord(record);
          setShowDetailModal(true);
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-center gap-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                record.isWin ? 'bg-green-100' : 'bg-red-100'
              }`}>
                {getGameTypeIcon(record.provider)}
              </div>
              <span className="text-xs text-gray-400">
                more
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 truncate">
                {record.gameTitle}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <Clock className="w-3 h-3 text-gray-500" />
                <span className="text-xs text-gray-500">
                  {record.date}
                </span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                {getProviderIcon(record.provider)}
                <span className="text-xs text-gray-400">
                  {getProviderName(record.provider)}
                </span>
              </div>
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <p className={`font-bold text-lg ${
              record.isWin ? 'text-green-600' : 'text-red-600'
            }`}>
              {record.isWin ? '+' : ''}{record.winLoss} {record.currency}
            </p>
            <div className="text-xs text-gray-500 mt-1">
              <div>Bet: {record.betAmount} {record.currency}</div>
            </div>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mt-2 ${getStatusColor(record.status)}`}>
              {record.status}
            </span>
          </div>
        </div>
      </div>
    );
  };

  // 如果正在加载，显示加载状态
  if (isLoading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 mx-auto mb-4 border-blue-500"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // 如果未登录，显示加载状态（这个会在 useEffect 中重定向）
  if (!isLoggedIn) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 mx-auto mb-4 border-blue-500"></div>
          <p className="text-gray-600">Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 flex flex-col bg-white">
      {/* 全局CSS样式 */}
      <style jsx global>{dateInputStyles}</style>
      
      {/* 固定顶部导航 */}
      <div className="flex-shrink-0 px-4 py-4 bg-white border-b border-gray-100">
        {/* 标题栏 */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push('/browse-menu')}
              className="p-2 rounded-lg transition-colors duration-200 hover:bg-gray-100"
            >
              <ChevronDown className="w-5 h-5 text-gray-600" style={{ transform: 'rotate(90deg)' }} />
            </button>
          </div>
          
          {/* 居中的可点击标题 */}
          <button
            onClick={() => setShowPageTypeModal(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg transition-colors duration-200 hover:bg-gray-100"
          >
            <currentPageType.icon className="w-5 h-5 text-gray-700" />
            <h1 className="text-lg font-semibold text-gray-900">
              {currentPageType.label}
            </h1>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>
          
          {/* 筛选按钮 */}
          <button 
            className="p-2 rounded-lg transition-colors duration-200 hover:bg-gray-100"
            onClick={() => setShowStatusModal(true)}
          >
            <Filter className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* 过滤条件区域 */}
        <div className="flex items-center gap-2 mb-4">
          {/* 时间筛选 */}
          <button
            onClick={() => setShowPeriodModal(true)}
            className="flex-1 flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 bg-white border border-gray-200 hover:border-gray-300 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm"
          >
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-medium text-gray-700">{currentPeriod.label}</span>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>

          {/* 游戏厂商筛选 */}
          <button
            onClick={() => setShowProviderModal(true)}
            className="flex-1 flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 bg-white border border-gray-200 hover:border-gray-300 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm"
          >
            <div className="flex items-center gap-2">
              {currentProvider.logo ? (
                <Image
                  src={currentProvider.logo}
                  alt={currentProvider.label}
                  width={16}
                  height={16}
                  className="w-4 h-4"
                />
              ) : (
                <Dice1 className="w-4 h-4 text-blue-500" />
              )}
              <span className="text-sm font-medium text-gray-700">{currentProvider.label}</span>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="flex-1 overflow-y-auto bg-gray-50 px-4 pb-4">
        {/* 投注记录列表 */}
        <div className="space-y-3 pt-4 pb-20">
          {filteredBetRecords.length > 0 ? (
            <>
              {filteredBetRecords.map((record) => (
                <BetRecordCard key={record.id} record={record} />
              ))}
              
              {/* 底部提示 - 没有更多数据 */}
              <div className="flex justify-center items-center py-6 text-gray-500">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-gray-300 rounded-full"></div>
                  <span className="text-sm">No more bet records</span>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-16">
              {/* 中央图标区域 */}
              <div className="relative mb-8">
                {/* 大圆圈背景 */}
                <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center">
                  <Target className="w-12 h-12 text-blue-600" />
                </div>
                {/* K字母标识 - 重叠在右上角 */}
                <div className="absolute -top-3 -right-3 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-base">K</span>
                </div>
              </div>
              
              {/* 主标题 */}
              <h2 className="text-2xl font-bold mb-3 text-center text-gray-800">
                No bets for the selected period
              </h2>
              
              {/* 副标题 */}
              <p className="text-base text-center mb-10 text-gray-600 max-w-sm">
                Make more predictions and win!
              </p>
              
              {/* 行动按钮 */}
              <button
                onClick={() => router.push('/browse-menu')}
                className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl transform hover:scale-105"
              >
                Place a bet
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 页面类型选择弹窗 */}
      {showPageTypeModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 animate-fadeIn" onClick={() => setShowPageTypeModal(false)}>
          <div className="w-full max-w-[430px] bg-white rounded-t-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl p-0 animate-slideUp relative" style={{maxHeight:'80vh'}} onClick={e => e.stopPropagation()}>
            <div className="flex flex-col items-center">
              <div className="w-10 h-[3px] bg-gray-200 rounded-full mb-2 mt-1" />
              <div className="flex items-center justify-between w-full px-4 pt-2 pb-2">
                <div className="w-8" />
                <div className="flex-1 text-center text-base font-semibold text-gray-900">Select page type</div>
                <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700" onClick={() => setShowPageTypeModal(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mx-4 mb-2" />
            <div className="overflow-y-auto" style={{maxHeight:'calc(80vh - 56px)'}}>
              {pageTypes.map((pageType) => (
                <button
                  key={pageType.id}
                  className={`flex items-center justify-between w-full px-5 py-4 text-[14px] font-medium transition text-gray-900 ${
                    selectedPageType === pageType.id ? 'bg-gray-50' : ''
                  }`}
                  onClick={() => handlePageTypeSelect(pageType.id)}
                >
                  <div className="flex items-center gap-3">
                    <pageType.icon className="w-5 h-5 text-gray-600" />
                    <div className="text-left">
                      <div className="font-medium">{pageType.label}</div>
                    </div>
                  </div>
                  {selectedPageType === pageType.id && (
                    <Check className="w-5 h-5 text-blue-500" />
                  )}
                </button>
              ))}
            </div>
            <div className="h-4" />
          </div>
        </div>
      )}

      {/* 状态筛选弹窗 */}
      {showStatusModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 animate-fadeIn" onClick={() => setShowStatusModal(false)}>
          <div className="w-full max-w-[430px] bg-white rounded-t-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl p-0 animate-slideUp relative" style={{maxHeight:'80vh'}} onClick={e => e.stopPropagation()}>
            <div className="flex flex-col items-center">
              <div className="w-10 h-[3px] bg-gray-200 rounded-full mb-2 mt-1" />
              <div className="flex items-center justify-between w-full px-4 pt-2 pb-2">
                <div className="w-8" />
                <div className="flex-1 text-center text-base font-semibold text-gray-900">Filter by Status</div>
                <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700" onClick={() => setShowStatusModal(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mx-4 mb-2" />
            <div className="overflow-y-auto" style={{maxHeight:'calc(80vh - 56px)'}}>
              {statusOptions.map((status) => (
                <button
                  key={status.id}
                  className={`flex items-center justify-between w-full px-5 py-4 text-[14px] font-medium transition text-gray-900 ${
                    selectedStatus === status.id ? 'bg-gray-50' : ''
                  }`}
                  onClick={() => {
                    setSelectedStatus(status.id);
                    setShowStatusModal(false);
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${
                      status.id === 'all' ? 'bg-gray-400' :
                      status.id === 'won' ? 'bg-green-500' :
                      status.id === 'lost' ? 'bg-red-500' :
                      status.id === 'pending' ? 'bg-yellow-500' :
                      status.id === 'cancelled' ? 'bg-gray-500' :
                      'bg-gray-500'
                    }`} />
                    <div className="text-left">
                      <div className={`font-medium ${status.color}`}>{status.label}</div>
                    </div>
                  </div>
                  {selectedStatus === status.id && (
                    <Check className="w-5 h-5 text-blue-500" />
                  )}
                </button>
              ))}
            </div>
            <div className="h-4" />
          </div>
        </div>
      )}

      {/* 游戏厂商筛选弹窗 */}
      {showProviderModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 animate-fadeIn" onClick={() => {
          setShowProviderModal(false);
          setProviderSearchTerm('');
        }}>
          <div className="w-full max-w-[430px] bg-white rounded-t-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl p-0 animate-slideUp relative" style={{maxHeight:'80vh'}} onClick={e => e.stopPropagation()}>
            <div className="flex flex-col items-center">
              <div className="w-10 h-[3px] bg-gray-200 rounded-full mb-2 mt-1" />
              <div className="flex items-center justify-between w-full px-4 pt-2 pb-2">
                <div className="w-8" />
                <div className="flex-1 text-center text-base font-semibold text-gray-900">Filter by Provider</div>
                <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700" onClick={() => {
                  setShowProviderModal(false);
                  setProviderSearchTerm('');
                }}>
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mx-4 mb-2" />
            <div className="overflow-y-auto px-4 pb-4" style={{maxHeight:'calc(80vh - 56px)'}}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Search Providers</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      value={providerSearchTerm}
                      onChange={(e) => setProviderSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Search providers..."
                    />
                  </div>
                </div>
                <div className="overflow-y-auto" style={{maxHeight:'calc(80vh - 56px - 100px)'}}>
                  {gameProviders
                    .filter(provider =>
                      provider.label.toLowerCase().includes(providerSearchTerm.toLowerCase())
                    )
                    .map((provider) => (
                      <button
                        key={provider.id}
                        className={`flex items-center justify-between w-full px-5 py-4 text-[14px] font-medium transition text-gray-900 ${
                          selectedProvider === provider.id ? 'bg-gray-50' : ''
                        }`}
                        onClick={() => {
                          setSelectedProvider(provider.id);
                          setShowProviderModal(false);
                          setProviderSearchTerm('');
                        }}
                      >
                        <div className="flex items-center gap-3">
                          {provider.logo ? (
                            <Image
                              src={provider.logo}
                              alt={provider.label}
                              width={20}
                              height={20}
                              className="w-5 h-5"
                            />
                          ) : (
                            <Dice1 className="w-5 h-5 text-gray-600" />
                          )}
                          <div className="text-left">
                            <div className="font-medium">{provider.label}</div>
                          </div>
                        </div>
                        {selectedProvider === provider.id && (
                          <Check className="w-5 h-5 text-blue-500" />
                        )}
                      </button>
                    ))}
                  {providerSearchTerm && gameProviders.filter(provider =>
                    provider.label.toLowerCase().includes(providerSearchTerm.toLowerCase())
                  ).length === 0 && (
                    <div className="flex flex-col items-center justify-center py-8 text-gray-500">
                      <Search className="w-8 h-8 mb-2 text-gray-400" />
                      <p className="text-sm">No providers found</p>
                      <p className="text-xs text-gray-400 mt-1">Try a different search term</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="h-4" />
          </div>
        </div>
      )}

      {/* 时间周期选择弹窗 */}
      {showPeriodModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 animate-fadeIn" onClick={() => setShowPeriodModal(false)}>
          <div className="w-full max-w-[430px] bg-white rounded-t-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl p-0 animate-slideUp relative" style={{maxHeight:'80vh'}} onClick={e => e.stopPropagation()}>
            <div className="flex flex-col items-center">
              <div className="w-10 h-[3px] bg-gray-200 rounded-full mb-2 mt-1" />
              <div className="flex items-center justify-between w-full px-4 pt-2 pb-2">
                <div className="w-8" />
                <div className="flex-1 text-center text-base font-semibold text-gray-900">Select period</div>
                <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700" onClick={() => setShowPeriodModal(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mx-4 mb-2" />
            <div className="overflow-y-auto" style={{maxHeight:'calc(80vh - 56px)'}}>
              {timePeriods.map((period) => (
                <button
                  key={period.id}
                  className={`flex items-center justify-between w-full px-5 py-3 text-[13px] font-medium transition text-gray-900 ${
                    selectedPeriod === period.id ? 'bg-gray-50' : ''
                  }`}
                  onClick={() => {
                    if (period.id === 'custom') {
                      setShowCustomDateModal(true);
                      setShowPeriodModal(false);
                    } else {
                      setSelectedPeriod(period.id);
                      setShowPeriodModal(false);
                    }
                  }}
                >
                  <div className="flex items-center gap-3">
                    <period.icon className="w-4 h-4 text-gray-500" />
                    <div className="text-left">
                      <div className="font-medium">{period.label}</div>
                      <div className="text-xs text-gray-500">{period.dateRange}</div>
                    </div>
                  </div>
                  {selectedPeriod === period.id && (
                    <Check className="w-5 h-5 text-blue-500" />
                  )}
                </button>
              ))}
            </div>
            <div className="h-4" />
          </div>
        </div>
      )}

      {/* 自定义日期选择弹窗 */}
      {showCustomDateModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 animate-fadeIn" onClick={() => setShowCustomDateModal(false)}>
          <div className="w-full max-w-[430px] bg-white rounded-t-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl p-0 animate-slideUp relative" style={{maxHeight:'80vh'}} onClick={e => e.stopPropagation()}>
            <div className="flex flex-col items-center">
              <div className="w-10 h-[3px] bg-gray-200 rounded-full mb-2 mt-1" />
              <div className="flex items-center justify-between w-full px-4 pt-2 pb-2">
                <div className="w-8" />
                <div className="flex-1 text-center text-base font-semibold text-gray-900">Select custom period</div>
                <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700" onClick={() => setShowCustomDateModal(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mx-4 mb-2" />
            <div className="overflow-y-auto px-4 pb-4" style={{maxHeight:'calc(80vh - 56px)'}}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                  <input
                    type="date"
                    value={customStartDate}
                    onChange={(e) => setCustomStartDate(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    lang="en"
                    data-date-format="YYYY-MM-DD"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                  <input
                    type="date"
                    value={customEndDate}
                    onChange={(e) => setCustomEndDate(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    lang="en"
                    data-date-format="YYYY-MM-DD"
                  />
                </div>
                <button
                  onClick={() => {
                    if (customStartDate && customEndDate) {
                      setSelectedPeriod('custom');
                      setShowCustomDateModal(false);
                    }
                  }}
                  disabled={!customStartDate || !customEndDate}
                  className="w-full py-3 px-4 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  Apply Custom Period
                </button>
              </div>
            </div>
            <div className="h-4" />
          </div>
        </div>
      )}

      {/* 投注记录详情弹窗 */}
      {showDetailModal && selectedBetRecord && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 animate-fadeIn" onClick={() => setShowDetailModal(false)}>
          <div className="w-full max-w-[430px] bg-white rounded-t-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl p-0 animate-slideUp relative" style={{maxHeight:'80vh'}} onClick={e => e.stopPropagation()}>
            <div className="flex flex-col items-center">
              <div className="w-10 h-[3px] bg-gray-200 rounded-full mb-2 mt-1" />
              <div className="flex items-center justify-between w-full px-4 pt-2 pb-2">
                <div className="w-8" />
                <div className="flex-1 text-center text-base font-semibold text-gray-900">Bet Details</div>
                <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700" onClick={() => setShowDetailModal(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mx-4 mb-2" />
            <div className="overflow-y-auto px-4 pb-4" style={{maxHeight:'calc(80vh - 56px)'}}>
              <div className="space-y-4">
                {/* 主要信息 */}
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                    selectedBetRecord.isWin ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {getGameTypeIcon(selectedBetRecord.provider)}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{selectedBetRecord.gameTitle}</h3>
                    <p className={`text-2xl font-bold ${
                      selectedBetRecord.isWin ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {selectedBetRecord.isWin ? '+' : ''}{selectedBetRecord.winLoss} {selectedBetRecord.currency}
                    </p>
                  </div>
                </div>

                {/* 详细信息 */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Order ID</span>
                    <span className="text-sm font-medium text-gray-900">{selectedBetRecord.orderId}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Game</span>
                    <span className="text-sm font-medium text-gray-900">{selectedBetRecord.gameTitle}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Provider</span>
                    <div className="flex items-center gap-2">
                      {getProviderIcon(selectedBetRecord.provider)}
                      <span className="text-sm font-medium text-gray-900">
                        {gameProviders.find(p => p.id === selectedBetRecord.provider)?.label || selectedBetRecord.provider}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Status</span>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedBetRecord.status)}`}>
                      {selectedBetRecord.status}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Date & Time</span>
                    <span className="text-sm font-medium text-gray-900">{selectedBetRecord.date}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Bet Amount</span>
                    <span className="text-sm font-medium text-gray-900">{selectedBetRecord.betAmount} {selectedBetRecord.currency}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Odds</span>
                    <span className="text-sm font-medium text-gray-900">{selectedBetRecord.odds}</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-sm text-gray-600">Result</span>
                    <span className={`text-sm font-medium ${
                      selectedBetRecord.isWin ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {selectedBetRecord.isWin ? '+' : ''}{selectedBetRecord.winLoss} {selectedBetRecord.currency}
                    </span>
                  </div>
                </div>

                {/* 操作按钮 */}
                <div className="flex gap-3 pt-4">
                  <button className="flex-1 py-3 px-4 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors">
                    Copy Order ID
                  </button>
                  <button className="flex-1 py-3 px-4 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                    Contact Support
                  </button>
                </div>
              </div>
            </div>
            <div className="h-4" />
          </div>
        </div>
      )}
    </div>
  );
} 