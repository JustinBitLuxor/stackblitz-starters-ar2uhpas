'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Search, Zap, Bell, Wallet, Headphones } from 'lucide-react'
import { useVip } from '@/hooks/useVip'
import { useTheme } from '@/theme/ThemeProvider'
import BrandLogo from '@/components/common/BrandLogo'
import Image from 'next/image'

export default function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const { user, isLoggedIn } = useVip()
  const { theme, colorMode } = useTheme()

  // 模拟账户数据
  const bonusBalance = 0.00 // 奖金余额
  const cashBalance = 125000.90 // 现金余额

  // 格式化金额显示 - 优化显示格式
  const formatAmount = (amount: number) => {
    // 如果金额为0，显示0.00
    if (amount === 0) {
      return '0.00';
    }
    // 否则显示完整金额，去除末尾的0
    const formatted = amount.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    });
    // 去除末尾的.00或.0
    return formatted.replace(/\.?0+$/, '');
  };

  // 处理客服点击
  const handleCustomerService = () => {
    // Tawk.to 客服聊天嵌入
    if (typeof window !== 'undefined' && (window as any).Tawk_API) {
      const tawkAPI = (window as any).Tawk_API;
      
      try {
        // 使用官方API切换聊天窗口显示状态
        if (tawkAPI.toggle) {
          tawkAPI.toggle();
        } else if (tawkAPI.maximize) {
          tawkAPI.maximize();
        } else {
          console.log('Tawk.to API methods not available');
        }
      } catch (error) {
        console.log('Tawk.to API error:', error);
      }
    } else {
      console.log('Customer service clicked - Tawk.to not loaded');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-colors duration-200 ${colorMode === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-[430px] mx-auto px-4 py-2 flex items-center justify-between">
        {/* 品牌Logo */}
        <Link href="/" className="flex items-center gap-2">
          <BrandLogo size="md" />
        </Link>

        {/* 右侧内容 - 根据登录状态显示不同内容 */}
        {isLoggedIn ? (
          <div className="flex items-center gap-3">
            {/* 钱包组合区域 */}
            <div className="flex items-center">
              {/* 余额显示区域 */}
              <button 
                onClick={() => router.push('/Wallet')}
                className={`flex items-center gap-2 px-3 py-1.5 transition-all duration-200 hover:shadow-md group ${
                  colorMode === 'dark' 
                    ? 'bg-gray-800/60 border border-gray-700/50 hover:bg-gray-700/70' 
                    : 'bg-gray-50/80 border border-gray-200/80 hover:bg-gray-100/90'
                } rounded-lg`}
              >
                {/* 奖金余额 */}
                <div className="flex items-center gap-1">
                  <Image 
                    src="/wallet/k.png" 
                    alt="Bonus" 
                    width={18} 
                    height={18} 
                    className="w-4.5 h-4.5"
                  />
                  <span className={`text-xs font-semibold transition-colors duration-200 ${
                    colorMode === 'dark' ? 'text-yellow-400' : 'text-yellow-600'
                  }`}>
                    {formatAmount(bonusBalance)}
                  </span>
                </div>
                
                {/* 分隔符 - 弱化效果 */}
                <span className={`text-xs ${colorMode === 'dark' ? 'text-gray-600' : 'text-gray-300'}`}>|</span>
                
                {/* 现金余额 */}
                <div className="flex items-center gap-1">
                  <Image 
                    src="/wallet/php.png" 
                    alt="Cash" 
                    width={20} 
                    height={20} 
                    className="w-5 h-5"
                  />
                  <span className={`text-xs font-semibold transition-colors duration-200 ${
                    colorMode === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {formatAmount(cashBalance)}
                  </span>
                </div>

                {/* 钱包图标提示 */}
                <Wallet className={`w-3 h-3 transition-all duration-200 ${
                  colorMode === 'dark' 
                    ? 'text-gray-500 group-hover:text-gray-400' 
                    : 'text-gray-400 group-hover:text-gray-500'
                }`} />
              </button>
            </div>

            {/* 通知图标 */}
            <button className="relative p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200">
              <Bell className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              {/* 通知红点 */}
              <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full"></div>
            </button>

            {/* 客服图标 */}
            <button 
              onClick={handleCustomerService}
              className="relative p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
            >
              <Headphones className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              href="/auth?mode=otp"
              className={`text-sm font-medium transition-colors ${colorMode === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Login
            </Link>
            <Link
              href="/auth?mode=otp"
              className="text-white text-xs font-semibold py-2 px-4 rounded-full shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
              style={{ background: 'var(--theme-gradient)' }}
            >
              Join & Get ₱7,888 Free
            </Link>

            {/* 客服图标 */}
            <button 
              onClick={handleCustomerService}
              className="relative p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
            >
              <Headphones className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
