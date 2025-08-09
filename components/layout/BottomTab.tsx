'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Home, Gift, Wallet, Megaphone, User } from 'lucide-react';
import { motion } from 'framer-motion';

interface BottomTabProps {
  isVisible: boolean;
  className?: string;
}

export default function BottomTab({ isVisible, className = '' }: BottomTabProps) {
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations();

  const tabs = [
    {
      key: 'home',
      label: t('nav.home', { default: 'Home' }),
      icon: Home,
      path: '/en',
    },
    {
      key: 'rewards',
      label: t('nav.rewards', { default: 'Rewards' }),
      icon: Gift,
      path: '/en/rewards',
    },
    {
      key: 'wallet', // FAB - 特殊处理
      label: t('nav.wallet', { default: 'Wallet' }),
      icon: Wallet,
      path: '/en/wallet',
    },
    {
      key: 'promotions',
      label: t('nav.promotions', { default: 'Promo' }),
      icon: Megaphone,
      path: '/en/promotions',
    },
    {
      key: 'profile',
      label: t('nav.profile', { default: 'My' }),
      icon: User,
      path: '/en/profile',
    },
  ];

  const isActive = (tabPath: string) => {
    if (tabPath === '/en') {
      return pathname === '/en' || pathname === '/en/';
    }
    return pathname.startsWith(tabPath);
  };

  const handleTabClick = (path: string, key: string) => {
    if (key === 'wallet') {
      // FAB特殊逻辑：如果已在钱包页面，回到首页
      if (pathname.includes('/wallet')) {
        router.push('/en');
      } else {
        router.push(path);
      }
    } else {
      router.push(path);
    }
  };

  return (
    <nav 
      className={`fixed bottom-0 left-0 w-full z-40 ${className}`}
      style={{
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      <div className="max-w-[430px] mx-auto relative">
        {/* 玻璃背景 */}
        <div className="glass border-t border-white/10 h-16">
          <div className="flex items-center justify-between px-6 h-full relative">
            
            {/* 左侧标签组 (Home, Rewards) */}
            <div className="flex gap-8">
              {tabs.slice(0, 2).map((tab) => {
                const active = isActive(tab.path);
                return (
                  <button
                    key={tab.key}
                    onClick={() => handleTabClick(tab.path, tab.key)}
                    className="flex flex-col items-center gap-1 transition-colors relative"
                  >
                    <div className="relative">
                      <tab.icon className={`w-6 h-6 ${active ? 'text-white' : 'text-zinc-400'}`} />
                      {active && (
                        <motion.div
                          layoutId="bottom-tab-pill"
                          className="absolute -inset-2 rounded-full pill -z-10"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        />
                      )}
                    </div>
                    <span className={`text-xs font-medium ${active ? 'text-white' : 'text-zinc-400'}`}>
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 中间 FAB (Wallet) */}
            <div className="absolute left-1/2 -translate-x-1/2 -top-2">
              <button
                onClick={() => handleTabClick(tabs[2].path, tabs[2].key)}
                className="btn-cta w-14 h-14 rounded-full flex items-center justify-center border-2 border-white/20 shadow-lg hover:scale-105 transition-transform"
              >
                <Wallet className="w-6 h-6 text-white" />
              </button>
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium text-zinc-400 whitespace-nowrap">
                {tabs[2].label}
              </span>
            </div>

            {/* 右侧标签组 (Promo, My) */}
            <div className="flex gap-8">
              {tabs.slice(3).map((tab) => {
                const active = isActive(tab.path);
                return (
                  <button
                    key={tab.key}
                    onClick={() => handleTabClick(tab.path, tab.key)}
                    className="flex flex-col items-center gap-1 transition-colors relative"
                  >
                    <div className="relative">
                      <tab.icon className={`w-6 h-6 ${active ? 'text-white' : 'text-zinc-400'}`} />
                      {active && (
                        <motion.div
                          layoutId="bottom-tab-pill-right"
                          className="absolute -inset-2 rounded-full pill -z-10"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        />
                      )}
                    </div>
                    <span className={`text-xs font-medium ${active ? 'text-white' : 'text-zinc-400'}`}>
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
