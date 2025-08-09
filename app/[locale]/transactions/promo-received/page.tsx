"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { ChevronDown, Filter, Calendar, X, Check, FileText, Wallet, Trophy, Gift, Clock } from "lucide-react";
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

// 动态生成促销记录数据
const generatePromoRecords = () => {
  const now = new Date();
  const records = [];
  
  // 生成过去30天的促销记录
  for (let i = 0; i < 30; i++) {
    const date = new Date(now);
    date.setDate(now.getDate() - i);
    
    // 随机生成促销类型
    const typeOptions = ['bonus', 'free_spin', 'cashback', 'reload'];
    const type = typeOptions[Math.floor(Math.random() * typeOptions.length)];
    
    // 随机生成金额 (10-500)
    const amount = Math.floor(Math.random() * 490) + 10;
    
    // 随机生成状态
    const statusOptions = ['active', 'claimed', 'expired', 'pending'];
    const status = statusOptions[Math.floor(Math.random() * statusOptions.length)];
    
    // 随机生成描述
    const descriptions = [
      'Welcome Bonus',
      'Daily Bonus',
      'Weekly Reload',
      'Free Spins Bonus',
      'Cashback Reward',
      'VIP Bonus',
      'Holiday Special',
      'Loyalty Reward'
    ];
    
    const description = descriptions[Math.floor(Math.random() * descriptions.length)];
    
    // 生成时间 (随机小时和分钟)
    const hours = Math.floor(Math.random() * 24);
    const minutes = Math.floor(Math.random() * 60);
    const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    
    // 格式化日期
    const dateString = date.toISOString().split('T')[0];
    const fullDate = `${dateString} ${timeString}`;
    
    // 生成订单号
    const orderId = `PROMO-${dateString.replace(/-/g, '')}-${(i + 1).toString().padStart(3, '0')}`;
    
    records.push({
      id: i + 1,
      type,
      amount,
      currency: '₽',
      status,
      date: fullDate,
      description,
      orderId
    });
  }
  
  return records;
};

// 促销记录数据 - 动态生成
const promoRecords = generatePromoRecords();

// 促销状态选项
const statusOptions = [
  {
    id: 'all',
    label: 'All Status',
    color: 'text-gray-600'
  },
  {
    id: 'active',
    label: 'Active',
    color: 'text-green-600'
  },
  {
    id: 'claimed',
    label: 'Claimed',
    color: 'text-blue-600'
  },
  {
    id: 'expired',
    label: 'Expired',
    color: 'text-red-600'
  },
  {
    id: 'pending',
    label: 'Pending',
    color: 'text-yellow-600'
  }
];

export default function PromoReceivedPage() {
  const router = useRouter();
  const locale = useLocale();
  const { user, isLoggedIn, isLoading } = useAuth();
  const { colorMode } = useTheme();
  
  // 页面状态
  const [selectedPageType, setSelectedPageType] = useState('promo-received');
  const [showPageTypeModal, setShowPageTypeModal] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('1-week');
  const [showPeriodModal, setShowPeriodModal] = useState(false);
  const [showCustomDateModal, setShowCustomDateModal] = useState(false);
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');
  const [selectedPromoRecord, setSelectedPromoRecord] = useState<any>(null);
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

  // 获取当前选中的时间周期
  const currentPeriod = timePeriods.find(p => p.id === selectedPeriod) || timePeriods[0];

  // 检查登录状态
  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      router.push('/auth?mode=password');
    }
  }, [isLoggedIn, isLoading, router]);

  // 获取当前选中的页面类型
  const currentPageType = pageTypes.find(p => p.id === selectedPageType) || pageTypes[3];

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

  // 过滤促销记录
  const filteredPromoRecords = promoRecords.filter(record => {
    // 按状态过滤
    if (selectedStatus !== 'all' && record.status !== selectedStatus) {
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
      case 'active':
        return 'text-green-700 bg-green-100';
      case 'claimed':
        return 'text-blue-700 bg-blue-100';
      case 'expired':
        return 'text-red-700 bg-red-100';
      case 'pending':
        return 'text-yellow-700 bg-yellow-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  // 促销记录卡片组件
  const PromoRecordCard = ({ record }: { record: any }) => {
    return (
      <div 
        className="p-4 rounded-xl transition-all duration-200 bg-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm border border-gray-100 cursor-pointer hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:border-gray-200 active:scale-[0.98]"
        onClick={() => {
          setSelectedPromoRecord(record);
          setShowDetailModal(true);
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-center gap-1">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Gift className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-xs text-gray-400">
                more
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 truncate">
                {record.description}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <Clock className="w-3 h-3 text-gray-500" />
                <span className="text-xs text-gray-500">
                  {record.date}
                </span>
              </div>
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="font-bold text-lg text-purple-600">
              +{record.amount} {record.currency}
            </p>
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

        {/* 时间筛选 */}
        <div className="flex items-center gap-2 mb-4">
          <button
            onClick={() => setShowPeriodModal(true)}
            className="flex items-center justify-between w-full px-4 py-3 rounded-xl transition-all duration-200 bg-white border border-gray-200 hover:border-gray-300 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm"
          >
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-purple-500" />
              <span className="text-sm font-medium text-gray-700">{currentPeriod.label}</span>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="flex-1 overflow-y-auto bg-gray-50 px-4 pb-4">
        {/* 促销记录列表 */}
        <div className="space-y-3 pt-4 pb-20">
          {filteredPromoRecords.length > 0 ? (
            <>
              {filteredPromoRecords.map((record) => (
                <PromoRecordCard key={record.id} record={record} />
              ))}
              
              {/* 底部提示 - 没有更多数据 */}
              <div className="flex justify-center items-center py-6 text-gray-500">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-gray-300 rounded-full"></div>
                  <span className="text-sm">No more promotional records</span>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-16">
              {/* 中央图标区域 */}
              <div className="relative mb-8">
                {/* 大圆圈背景 */}
                <div className="w-24 h-24 rounded-full bg-purple-100 flex items-center justify-center">
                  <Gift className="w-12 h-12 text-purple-600" />
                </div>
                {/* K字母标识 - 重叠在右上角 */}
                <div className="absolute -top-3 -right-3 w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-base">K</span>
                </div>
              </div>
              
              {/* 主标题 */}
              <h2 className="text-2xl font-bold mb-3 text-center text-gray-800">
                No promotional records for the selected period
              </h2>
              
              {/* 副标题 */}
              <p className="text-base text-center mb-10 text-gray-600 max-w-sm">
                Keep playing to receive exciting promotional rewards!
              </p>
              
              {/* 行动按钮 */}
              <button
                onClick={() => router.push('/browse-menu')}
                className="px-10 py-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl transform hover:scale-105"
              >
                Explore Promotions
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
                      status.id === 'active' ? 'bg-green-500' :
                      status.id === 'claimed' ? 'bg-blue-500' :
                      status.id === 'expired' ? 'bg-red-500' :
                      status.id === 'pending' ? 'bg-yellow-500' :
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

      {/* 促销记录详情弹窗 */}
      {showDetailModal && selectedPromoRecord && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 animate-fadeIn" onClick={() => setShowDetailModal(false)}>
          <div className="w-full max-w-[430px] bg-white rounded-t-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl p-0 animate-slideUp relative" style={{maxHeight:'80vh'}} onClick={e => e.stopPropagation()}>
            <div className="flex flex-col items-center">
              <div className="w-10 h-[3px] bg-gray-200 rounded-full mb-2 mt-1" />
              <div className="flex items-center justify-between w-full px-4 pt-2 pb-2">
                <div className="w-8" />
                <div className="flex-1 text-center text-base font-semibold text-gray-900">Promo Details</div>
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
                  <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center">
                    <Gift className="w-8 h-8 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{selectedPromoRecord.description}</h3>
                    <p className="text-2xl font-bold text-purple-600">
                      +{selectedPromoRecord.amount} {selectedPromoRecord.currency}
                    </p>
                  </div>
                </div>

                {/* 详细信息 */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Order ID</span>
                    <span className="text-sm font-medium text-gray-900">{selectedPromoRecord.orderId}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Type</span>
                    <span className="text-sm font-medium text-gray-900 capitalize">{selectedPromoRecord.type.replace('_', ' ')}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Status</span>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedPromoRecord.status)}`}>
                      {selectedPromoRecord.status}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Date & Time</span>
                    <span className="text-sm font-medium text-gray-900">{selectedPromoRecord.date}</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-sm text-gray-600">Amount</span>
                    <span className="text-sm font-medium text-purple-600">
                      +{selectedPromoRecord.amount} {selectedPromoRecord.currency}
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