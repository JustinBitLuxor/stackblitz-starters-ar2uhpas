'use client'

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  Home, Gamepad2, Trophy, Wallet, User, Gift, Megaphone
} from 'lucide-react';
import { useLocale } from 'next-intl';

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // 滚动监听隐藏底部栏
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const navItems = [
    {
      key: 'home',
      label: 'Home',
      icon: Home,
      path: `/${locale}`,
    },
    {
      key: 'rewards',
      label: 'Rewards',
      icon: Gift,
      path: `/${locale}/rewards`,
    },
    {
      key: 'wallet',
      label: 'Wallet',
      icon: Wallet,
      path: `/${locale}/wallet`,
      isCenter: true, // 中间的特殊按钮
    },
    {
      key: 'promotions',
      label: 'Promo',
      icon: Megaphone,
      path: `/${locale}/promotions`,
    },
    {
      key: 'profile',
      label: 'My',
      icon: User,
      path: `/${locale}/account`,
    },
  ];

  const isActive = (itemPath: string) => {
    if (itemPath === `/${locale}`) {
      return pathname === `/${locale}` || pathname === `/${locale}/`;
    }
    return pathname.startsWith(itemPath);
  };

  const handleNavClick = (path: string, key: string) => {
    router.push(path);
  };

  return (
    <nav 
      className={`fixed bottom-0 left-0 right-0 z-20 bg-white border-t border-gray-200 transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="max-w-[430px] mx-auto px-4">
        <div className="flex items-center justify-around h-16 relative">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            
            if (item.isCenter) {
              // 中间的 Wallet FAB
              return (
                <button
                  key={item.key}
                  onClick={() => handleNavClick(item.path, item.key)}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-200"
                >
                  <Icon className="w-6 h-6 text-white" />
                </button>
              );
            }

            return (
              <button
                key={item.key}
                onClick={() => handleNavClick(item.path, item.key)}
                className={`flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition-all duration-200 ${
                  active 
                    ? 'text-blue-600 bg-blue-50' 
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'text-blue-600' : 'text-gray-500'}`} />
                <span className={`text-xs font-medium ${active ? 'text-blue-600' : 'text-gray-500'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}