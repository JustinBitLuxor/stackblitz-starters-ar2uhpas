"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { ChevronDown, Filter, Calendar, X, Check, FileText, Wallet, Trophy, Gift } from "lucide-react";
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/theme/ThemeProvider';
import { useLocale } from 'next-intl';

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

export default function BetHistoryPage() {
  const router = useRouter();
  const locale = useLocale();
  const { user, isLoggedIn, isLoading } = useAuth();
  const { colorMode } = useTheme();
  
  // 页面状态
  const [selectedPageType, setSelectedPageType] = useState('bet-history');
  const [showPageTypeModal, setShowPageTypeModal] = useState(false);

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

  // 如果正在加载，显示加载状态
  if (isLoading) {
    return (
      <div className={`fixed inset-0 flex items-center justify-center transition-colors duration-200 ${colorMode === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 mx-auto mb-4" style={{ borderColor: 'var(--theme-primary)' }}></div>
          <p className={`transition-colors duration-200 ${colorMode === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Loading...</p>
        </div>
      </div>
    );
  }

  // 如果未登录，显示加载状态（这个会在 useEffect 中重定向）
  if (!isLoggedIn) {
    return (
      <div className={`fixed inset-0 flex items-center justify-center transition-colors duration-200 ${colorMode === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 mx-auto mb-4" style={{ borderColor: 'var(--theme-primary)' }}></div>
          <p className={`transition-colors duration-200 ${colorMode === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`fixed inset-0 flex flex-col transition-colors duration-200 ${colorMode === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* 固定顶部导航 */}
      <div className={`flex-shrink-0 px-4 py-4 transition-colors duration-200 ${colorMode === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
        {/* 标题栏 */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push('/browse-menu')}
              className={`p-2 rounded-lg transition-colors duration-200 ${
                colorMode === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
              }`}
            >
              <ChevronDown className={`w-5 h-5 transition-colors duration-200 ${
                colorMode === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`} style={{ transform: 'rotate(90deg)' }} />
            </button>
          </div>
          
          {/* 居中的可点击标题 */}
          <button
            onClick={() => setShowPageTypeModal(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <currentPageType.icon className={`w-5 h-5 transition-colors duration-200 ${
              colorMode === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`} />
            <h1 className={`text-lg font-semibold transition-colors duration-200 ${
              colorMode === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              {currentPageType.label}
            </h1>
            <ChevronDown className={`w-4 h-4 transition-colors duration-200 ${
              colorMode === 'dark' ? 'text-gray-400' : 'text-gray-500'
            }`} />
          </button>
          
          {/* 筛选按钮 */}
          <button 
            className={`p-2 rounded-lg transition-colors duration-200 ${
              colorMode === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
            }`}
          >
            <Filter className={`w-5 h-5 transition-colors duration-200 ${
              colorMode === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`} />
          </button>
        </div>
      </div>

      {/* 主要内容区域 - 空状态设计 */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <div className="flex flex-col items-center justify-center py-12">
          {/* 中央图标区域 */}
          <div className="relative mb-6">
            {/* 大圆圈背景 */}
            <div className="w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
              <Calendar className="w-10 h-10 text-blue-600 dark:text-blue-400" />
            </div>
            {/* K字母标识 - 重叠在右上角 */}
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">K</span>
            </div>
          </div>
          
          {/* 主标题 */}
          <h2 className={`text-xl font-bold mb-2 text-center ${
            colorMode === 'dark' ? 'text-gray-200' : 'text-gray-800'
          }`}>
            No bets for the selected period
          </h2>
          
          {/* 副标题 */}
          <p className={`text-sm text-center mb-8 ${
            colorMode === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Make more predictions and win!
          </p>
          
          {/* 行动按钮 */}
          <button
            onClick={() => router.push('/browse-menu')}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]"
          >
            Place a bet
          </button>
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
    </div>
  );
} 