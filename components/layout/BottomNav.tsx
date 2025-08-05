'use client'

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  Home, Dice1, Trophy, Wallet,
  ChevronRight, Gift, Menu, ChevronLeft, Package, X, House
} from 'lucide-react';
import { useCategoryStore } from '@/stores/categoryStore';
import { useTheme } from '@/theme/ThemeProvider';

export default function BottomNav() {
  const { theme, colorMode } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [menuKey, setMenuKey] = useState(0);
  const [isClient, setIsClient] = useState(false); // 添加客户端状态
  const { setActiveCategory } = useCategoryStore();

  // 确保只在客户端渲染
  useEffect(() => {
    setIsClient(true);
  }, []);

  // 页面底部内边距设置
  useEffect(() => {
    // 全屏覆盖页面不设置padding-bottom
    const isFullScreenPage = pathname.startsWith('/bets-history') || pathname.startsWith('/transactions');
    
    if (pathname === '/' && !isFullScreenPage) {
      document.body.style.paddingBottom = '80px';
    } else {
      document.body.style.paddingBottom = '';
    }
    // 当路径变化时，更新key
    setMenuKey(prev => prev + 1);
  }, [pathname]);

  // 滚动监听隐藏底部栏
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          const threshold = 50;
          setIsVisible(currentScrollY < lastScrollY || currentScrollY <= threshold);
          setLastScrollY(currentScrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // 判断当前页面状态
  const isBrowseMenu = pathname === '/browse-menu';

  const leftNavItems = [
    {
      name: 'Browse', // 名称始终不变
      icon: isClient && pathname === '/browse-menu' ? X : Menu, // 在页面时显示关闭图标
      onClick: () => {
        if (pathname === '/browse-menu') {
          router.push('/'); // 直接回到首页
        } else {
          router.push('/browse-menu');
        }
      },
    },
    { 
      name: 'Rewards', // 名称始终不变
      icon: isClient && pathname === '/rewards' ? X : Gift, // 在页面时显示关闭图标
      onClick: () => {
        if (pathname === '/rewards') {
          router.push('/'); // 直接回到首页
        } else {
          router.push('/rewards');
        }
      },
    },
  ];

  const rightNavItems = [
    { 
      name: 'Promo', // 名称始终不变
      icon: isClient && pathname === '/promotions' ? X : Package, // 在页面时显示关闭图标
      onClick: () => {
        if (pathname === '/promotions') {
          router.push('/'); // 直接回到首页
        } else {
          router.push('/promotions');
        }
      },
    },
  ];

  const dynamicNav =
    pathname === '/'
      ? { 
          name: 'Casino', 
          icon: Dice1, 
          href: '/casino',
          onClick: () => {
            setActiveCategory('Slots'); // 默认选中Slots分类
            router.push('/casino');
          }
        }
      : pathname === '/casino'
      ? { 
          name: 'Sports', 
          icon: Trophy, 
          href: '/sports',
          onClick: () => router.push('/sports')
        }
      : pathname === '/sports'
      ? { 
          name: 'Home', 
          icon: House, 
          href: '/',
          onClick: () => router.push('/')
        }
      : { 
          name: 'Casino', 
          icon: Dice1, 
          href: '/casino',
          onClick: () => {
            setActiveCategory('Slots'); // 默认选中Slots分类
            router.push('/casino');
          }
        };

  return (
    <nav
      className={`fixed bottom-0 left-0 right-0 w-full z-40 transition-all duration-300 bottom-nav-fixed ${
        isVisible ? '' : 'translate-y-full'
      } ${colorMode === 'dark' ? 'bg-gray-900' : 'bg-white'}`}
      style={{ 
        bottom: 0, 
        margin: 0, 
        padding: 0,
        boxSizing: 'border-box',
        borderTop: 'none',
        borderBottom: 'none',
        outline: 'none'
      }}
    >
      <div className="max-w-[430px] mx-auto relative" style={{ margin: 0, padding: 0 }}>
        {/* 主内容区域 */}
        <div className="flex justify-between items-center h-16 px-6 relative">
          {/* 左侧菜单组 */}
          <div className="flex gap-8">
            {leftNavItems.map((item) => (
              <button
                key={item.name}
                className="flex flex-col items-center gap-1 text-xs transition-all duration-200"
                style={{ 
                  '--tw-hover-text-opacity': '1'
                } as React.CSSProperties & { '--tw-hover-text-opacity': string }}
                onClick={item.onClick}
              >
                <item.icon className="w-6 h-6 text-gray-600" />
                <span className={`transition-colors duration-200 ${colorMode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{item.name}</span>
              </button>
            ))}
          </div>

          {/* 中间浮动按钮（仅图标，无文字） */}
          <div 
            key={`wallet-button-${menuKey}`}
            className={`absolute left-1/2 -translate-x-1/2 bottom-2 z-10 transition-transform duration-300 ${
              isVisible ? '' : 'translate-y-full'
            }`}
          >
            <div className="relative flex flex-col items-center">
              {/* 主按钮 */}
              <button
                onClick={() => {
                  // 确保逻辑清晰
                  if (pathname === '/Wallet') {
                    router.push('/'); // 在wallet页面时，点击回到首页
                  } else {
                    router.push('/Wallet'); // 不在wallet页面时，点击进入wallet页面
                  }
                }}
                className="relative w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center border-2 border-white floating-button button-ripple"
                style={{ backgroundColor: 'var(--theme-button)' }}
              >
                {isClient && pathname === '/Wallet' ? (
                  <X className="w-6 h-6 text-white drop-shadow-sm" />
                ) : (
                  <Wallet className="w-6 h-6 text-white drop-shadow-sm" />
                )}
              </button>
              {/* 菜单名称 - 在按钮下方，不被遮挡 */}
              <span className={`text-xs mt-1 font-medium transition-colors duration-200 ${colorMode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                Wallet
              </span>
            </div>
          </div>

          {/* 右侧菜单组 */}
          <div className="flex gap-8">
            {rightNavItems.map((item) => (
              <button
                key={item.name}
                className="flex flex-col items-center gap-1 text-xs transition-all duration-200"
                style={{ 
                  '--tw-hover-text-opacity': '1'
                } as React.CSSProperties & { '--tw-hover-text-opacity': string }}
                onClick={item.onClick}
              >
                <item.icon className="w-6 h-6 text-gray-600" />
                <span className={`transition-colors duration-200 ${colorMode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{item.name}</span>
              </button>
            ))}
            {/* 动态菜单 */}
            <button
              key={dynamicNav.name}
              className="flex flex-col items-center gap-1 text-xs text-gray-500 transition-all duration-200"
              style={{ 
                '--tw-hover-text-opacity': '1'
              } as React.CSSProperties & { '--tw-hover-text-opacity': string }}
              onClick={dynamicNav.onClick}
            >
              <span className="flex items-center justify-center">
                <dynamicNav.icon className="w-6 h-6 text-gray-600" />
                <ChevronRight className="w-3 h-3 ml-0.5 text-gray-600" />
              </span>
              <span className={`transition-colors duration-200 ${colorMode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{dynamicNav.name}</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
