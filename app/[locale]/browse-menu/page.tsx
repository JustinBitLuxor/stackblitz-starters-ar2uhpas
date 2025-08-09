'use client';

import { useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import {
  User, Trophy, Dice5, ArrowUp, ArrowDown, Clock, ArrowUpDown,
  Copy, Gift, Star, Crown, Smartphone, Moon, Sun, Globe,
  Headphones, LogOut, Palette, Edit3
} from "lucide-react";
import { useAuthVipCompatibility } from "@/hooks/useAuth";
import { useTheme } from "@/theme/ThemeProvider";
import { useLocale } from 'next-intl';
import Image from "next/image";
import GameCard from "@/components/games/GameCard";
import { getGamesByCategory } from "@/utils/gameData";
import { MenuGroup } from "@/components/account/MenuGroup";
import UnifiedLanguageModal from "@/components/common/UnifiedLanguageModal";
import clsx from "clsx";

const tabs = [
  { key: "account", label: "Account", icon: User },
  { key: "sports", label: "Sports", icon: Trophy },
  { key: "casino", label: "Casino", icon: Dice5 },
];

const vipLevels = [
  { level: 1, name: "Bronze", avatar: "/images/vip/persona/8fcfd0d02a3d367898f49563faa1e532.avif" },
  { level: 2, name: "Silver", avatar: "/images/vip/persona/215c193590b4272538e4e553b1144e58.avif" },
  { level: 3, name: "Gold", avatar: "/images/vip/persona/6f1cf1f301d4a46a0555315fa91f116e.avif" },
  { level: 4, name: "Platinum", avatar: "/images/vip/persona/877784eec7f1d2dc66b275ed92f7421f.avif" },
  { level: 5, name: "Diamond", avatar: "/images/vip/persona/1365a285b7e01b9a350cdff9edc3695a.avif" },
];

// 生成默认昵称
const generateDefaultNickname = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'kingph';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export default function BrowseMenuPage() {
  const router = useRouter();
  const locale = useLocale();
  const [activeTab, setActiveTab] = useState("account");
  const { user, isLoggedIn, logout } = useAuthVipCompatibility();
  const { colorMode, toggleColorMode, theme, setTheme } = useTheme();
  const [recentGames, setRecentGames] = useState<any[]>([]);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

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
    
    console.log('Browse Menu - Saved Scroll Position:', savedScrollPosition);
    console.log('Browse Menu - Return URL:', returnUrl);
    console.log('Browse Menu - Current URL:', window.location.href);
    console.log('Browse Menu - Current Path:', window.location.pathname);
    
    // 检查当前页面是否是返回的目标页面
    const currentPath = window.location.pathname;
    const isReturnTarget = returnUrl && (
      returnUrl === window.location.href || 
      returnUrl === currentPath || 
      returnUrl === window.location.origin + currentPath ||
      returnUrl.includes('/browse-menu')
    );
    
    console.log('Browse Menu - Is Return Target:', isReturnTarget);
    
    // 只有当当前页面是返回的目标页面时才恢复滚动位置
    if (savedScrollPosition && isReturnTarget) {
      console.log('Browse Menu - Restoring scroll position to:', savedScrollPosition);
      
      const targetScrollPosition = parseInt(savedScrollPosition);
      
      // 立即设置滚动位置，避免用户看到滚动过程
      window.scrollTo(0, targetScrollPosition);
      
      // 等待页面渲染完成后再次确保滚动位置正确
      const ensureScrollPosition = () => {
        const currentScroll = window.scrollY;
        console.log('Browse Menu - Current scroll after immediate set:', currentScroll);
        console.log('Browse Menu - Target scroll:', targetScrollPosition);
        
        if (Math.abs(currentScroll - targetScrollPosition) > 10) {
          console.log('Browse Menu - Adjusting scroll position');
          window.scrollTo(0, targetScrollPosition);
        }
        
        // 清除sessionStorage数据，避免影响后续导航
        sessionStorage.removeItem('gamePageScrollPosition');
        sessionStorage.removeItem('gamePageReturnUrl');
        console.log('Browse Menu - Cleared sessionStorage');
      };
      
      // 多次检查确保滚动位置正确
      setTimeout(ensureScrollPosition, 100);
      setTimeout(ensureScrollPosition, 300);
      setTimeout(ensureScrollPosition, 600);
      
      // 最后一次检查，在页面完全挂载后
      setTimeout(() => {
        if (mounted) {
          ensureScrollPosition();
        }
      }, 1000);
    }
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;
    
    const allGames = [
      ...getGamesByCategory("slots"),
      ...getGamesByCategory("casino"),
      ...getGamesByCategory("fishing"),
    ];
    const shuffled = allGames.sort(() => 0.5 - Math.random());
    const games = shuffled.slice(0, 6).map((g) => ({
      ...g,
      action: () => {
        // 保存当前页面信息用于返回时恢复滚动位置
        const currentUrl = window.location.href;
        const currentScrollPosition = window.scrollY;
        
        // 保存返回URL和滚动位置到sessionStorage
        sessionStorage.setItem('gamePageReturnUrl', currentUrl);
        sessionStorage.setItem('gamePageScrollPosition', currentScrollPosition.toString());
        
        router.push(`/game/${g.id}`);
      },
    }));
    setRecentGames(games);
  }, [router, mounted]);

  const getUserVipLevel = useCallback(() => {
    const level = user?.currentLevel || 3;
    return vipLevels.find((v) => v.level === level) || vipLevels[2];
  }, [user?.currentLevel]);

  const handleLogout = useCallback(() => {
    // 保存当前页面信息用于返回时恢复滚动位置
    const currentUrl = window.location.href;
    const currentScrollPosition = window.scrollY;
    
    // 保存返回URL和滚动位置到sessionStorage
    sessionStorage.setItem('browseMenuReturnUrl', currentUrl);
    sessionStorage.setItem('browseMenuScrollPosition', currentScrollPosition.toString());

    logout();
    router.push(`/${locale}/`); // 直接回到首页
  }, [logout, router]);

  const copyUserId = useCallback(async () => {
    try {
      await navigator.clipboard.writeText("2131793");
    } catch {}
  }, []);



  const quickActions = [
    { 
      icon: ArrowUp, 
      label: "Deposit", 
      action: () => {
        // 保存当前页面信息用于返回时恢复滚动位置
        const currentUrl = window.location.href;
        const currentScrollPosition = window.scrollY;
        
        // 保存返回URL和滚动位置到sessionStorage
        sessionStorage.setItem('walletReturnUrl', currentUrl);
        sessionStorage.setItem('walletScrollPosition', currentScrollPosition.toString());
        
        router.push(`/${locale}/wallet`);
      }
    },
    { 
      icon: ArrowDown, 
      label: "Withdraw", 
      action: () => {
        // 保存当前页面信息用于返回时恢复滚动位置
        const currentUrl = window.location.href;
        const currentScrollPosition = window.scrollY;
        
        // 保存返回URL和滚动位置到sessionStorage
        sessionStorage.setItem('walletReturnUrl', currentUrl);
        sessionStorage.setItem('walletScrollPosition', currentScrollPosition.toString());
        
        router.push(`/${locale}/wallet`);
      }
    },
    { 
      icon: Clock, 
      label: "Bets History", 
      action: () => {
        // 保存当前页面信息用于返回时恢复滚动位置
        const currentUrl = window.location.href;
        const currentScrollPosition = window.scrollY;
        
        // 保存返回URL和滚动位置到sessionStorage
        sessionStorage.setItem('betsHistoryReturnUrl', currentUrl);
        sessionStorage.setItem('betsHistoryScrollPosition', currentScrollPosition.toString());
        
        router.push(`/${locale}/bets-history`);
      }
    },
    { 
      icon: ArrowUpDown, 
      label: "Transactions", 
      action: () => {
        // 保存当前页面信息用于返回时恢复滚动位置
        const currentUrl = window.location.href;
        const currentScrollPosition = window.scrollY;
        
        // 保存返回URL和滚动位置到sessionStorage
        sessionStorage.setItem('transactionsReturnUrl', currentUrl);
        sessionStorage.setItem('transactionsScrollPosition', currentScrollPosition.toString());
        
        router.push(`/${locale}/transactions`);
      }
    },
  ];

  if (!mounted) {
    return null;
  }

  return (
    <div className={clsx("min-h-screen flex flex-col pt-14 transition-colors duration-200", colorMode === "dark" ? "bg-gray-900" : "bg-white")}>
      {/* 顶部 Tabs */}
      <div className={clsx("flex justify-around fixed top-14 left-0 right-0 z-10 transition-colors border-b", colorMode === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200")}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={clsx("flex flex-col items-center flex-1 py-3 text-sm relative", isActive ? "font-bold text-black dark:text-white" : "text-gray-400")}>
              <Icon className="w-5 h-5 mb-1" />
              {tab.label}
              {isActive && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-2.5 rounded-full bg-primary" style={{ width: "60%" }} />}
            </button>
          );
        })}
      </div>

      <div className="pt-[calc(3.5rem+3rem-1.8rem)]">
      {activeTab === "account" && (
          <div className="max-w-[430px] mx-auto px-4 py-4 space-y-4">
            {/* 用户卡片 */}
            <div className="bg-[#F4F4F4] dark:bg-gray-800 rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm p-6">
          {isLoggedIn ? (
                <div className="space-y-4">
                  {/* 用户信息行 */}
                  <div className="flex items-center gap-4">
                  <div className="relative">
                    <Image
                        src={user?.avatar || getUserVipLevel().avatar} 
                      alt="VIP Avatar"
                        width={64} 
                        height={64} 
                      className="rounded-full"
                    />
                      <button
                        onClick={() => {
                          // 保存当前页面信息用于返回时恢复滚动位置
                          const currentUrl = window.location.href;
                          const currentScrollPosition = window.scrollY;
                          
                          // 保存返回URL和滚动位置到sessionStorage
                          sessionStorage.setItem('profileEditReturnUrl', currentUrl);
                          sessionStorage.setItem('profileEditScrollPosition', currentScrollPosition.toString());
                          
                          router.push(`/${locale}/profile-edit`);
                        }}
                        className="absolute -bottom-1 -right-1 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors"
                      >
                        <Edit3 className="w-3 h-3 text-white" />
                      </button>
                    </div>
                    <div className="flex-1">
                      {/* 昵称 - 更突出显示 */}
                      <div className="mb-2">
                        <span className="font-bold text-xl text-gray-900 dark:text-white">
                          {user?.nickname || generateDefaultNickname()}
                        </span>
                      </div>
                      
                      {/* ID - 弱化显示 */}
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-gray-500">ID: 2131793</span>
                        <button onClick={copyUserId} className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors">
                          <Copy className="w-3 h-3 text-gray-400" />
                        </button>
                      </div>
                    </div>
                    
                    {/* VIP等级 - 贴近右侧 */}
                    <div className="flex flex-col items-end gap-2">
                      <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">
                        {getUserVipLevel().name} LV{user?.currentLevel || 3}
                      </span>
                      
                      {/* 圆形经验进度环 */}
                      <div className="relative w-12 h-12">
                        <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 36 36">
                          {/* 背景圆环 */}
                          <circle
                            cx="18"
                            cy="18"
                            r="16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="text-gray-200 dark:text-gray-700"
                          />
                          {/* 进度圆环 */}
                          <circle
                            cx="18"
                            cy="18"
                            r="16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            className="text-purple-500"
                            strokeDasharray={`${(1250 / 2000) * 100} 100`}
                          />
                        </svg>
                        {/* 中心文字 */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">
                            {Math.round((1250 / 2000) * 100)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* 升级引导区 - 贴近进度环 */}
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 text-center">
                    Want to level up faster?{" "}
                    <button
                      className="text-purple-600 dark:text-purple-400 font-semibold underline"
                      onClick={() => {
                        // 保存当前页面信息用于返回时恢复滚动位置
                        const currentUrl = window.location.href;
                        const currentScrollPosition = window.scrollY;
                        
                        // 保存返回URL和滚动位置到sessionStorage
                        sessionStorage.setItem('vipClubReturnUrl', currentUrl);
                        sessionStorage.setItem('vipClubScrollPosition', currentScrollPosition.toString());
                        
                        router.push(`/${locale}/vip-club`);
                      }}
                    >
                      Visit VIP Club →
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-xl text-gray-900 dark:text-white mb-1">👋 Hey there!</div>
                    <div className="text-xs text-gray-500">It's time to sign up!</div>
                  </div>
                  <button className="text-white px-4 py-2 rounded-xl font-semibold text-sm shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] bg-gradient-to-br from-purple-500 to-fuchsia-500">
                    Join now
                  </button>
                </div>
              )}
              </div>

            {/* 快捷操作 - 仅登录显示 */}
            {isLoggedIn && (
              <div className="grid grid-cols-4 gap-3">
                {quickActions.map((item, i) => (
                  <button key={i} onClick={item.action} className="bg-[#F4F4F4] dark:bg-gray-800 rounded-xl py-3 text-center shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm hover:bg-[#E8E8E8] dark:hover:bg-gray-700 transition-colors">
                    <item.icon className="w-6 h-6 mx-auto text-gray-700 dark:text-gray-300 mb-1" />
                    <p className="text-xs text-gray-600 dark:text-gray-300">{item.label}</p>
                     </button>
                   ))}
                 </div>
            )}

            {/* ✅ Recently Played：仅登录显示 */}
            {isLoggedIn && (
              <div>
                <h3 className="text-sm text-gray-500 mb-3">Recently Played</h3>
                <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
                  {recentGames.map((game) => (
                    <div key={game.id} className="flex-shrink-0 hover:scale-105 transition-all" style={{ width: "80px" }} onClick={game.action}>
                        <GameCard
                          cover={game.cover}
                          providerLogo={game.providerLogo}
                          providerName={game.providerName}
                          size="small"
                          className="w-full aspect-[3/4]"
                        />
                      </div>
                    ))}
                  </div>
              </div>
            )}

            {/* 功能菜单 */}
            <MenuGroup items={[
              { 
                icon: Gift, 
                label: "Discover Loyalty Benefits", 
                action: () => {
                  // 保存当前页面信息用于返回时恢复滚动位置
                  const currentUrl = window.location.href;
                  const currentScrollPosition = window.scrollY;
                  
                  // 保存返回URL和滚动位置到sessionStorage
                  sessionStorage.setItem('loyaltyReturnUrl', currentUrl);
                  sessionStorage.setItem('loyaltyScrollPosition', currentScrollPosition.toString());
                  
                  router.push(`/${locale}/loyalty`);
                }, 
                color: "text-purple-600" 
              },
              { 
                icon: Star, 
                label: "Promotions", 
                action: () => {
                  // 保存当前页面信息用于返回时恢复滚动位置
                  const currentUrl = window.location.href;
                  const currentScrollPosition = window.scrollY;
                  
                  // 保存返回URL和滚动位置到sessionStorage
                  sessionStorage.setItem('promotionsReturnUrl', currentUrl);
                  sessionStorage.setItem('promotionsScrollPosition', currentScrollPosition.toString());
                  
                  router.push(`/${locale}/promotions`);
                }, 
                color: "text-yellow-600" 
              },
            ]} />
            <MenuGroup items={[
              { 
                icon: Crown, 
                label: "VIP Club", 
                action: () => {
                  // 保存当前页面信息用于返回时恢复滚动位置
                  const currentUrl = window.location.href;
                  const currentScrollPosition = window.scrollY;
                  
                  // 保存返回URL和滚动位置到sessionStorage
                  sessionStorage.setItem('vipClubReturnUrl', currentUrl);
                  sessionStorage.setItem('vipClubScrollPosition', currentScrollPosition.toString());
                  
                  router.push(`/${locale}/vip-club`);
                }, 
                color: "text-orange-600" 
              },
              { 
                icon: Smartphone, 
                label: "Download App", 
                action: () => {
                  // 保存当前页面信息用于返回时恢复滚动位置
                  const currentUrl = window.location.href;
                  const currentScrollPosition = window.scrollY;
                  
                  // 保存返回URL和滚动位置到sessionStorage
                  sessionStorage.setItem('downloadAppReturnUrl', currentUrl);
                  sessionStorage.setItem('downloadAppScrollPosition', currentScrollPosition.toString());
                  
                  router.push(`/${locale}/download-app`);
                }, 
                color: "text-blue-600" 
              },
            ]} />
            <MenuGroup items={[
              {
                icon: colorMode === "light" ? Moon : Sun,
                label: "Dark Mode",
                action: toggleColorMode,
                showArrow: false,
                rightContent: colorMode === "light" ? "Light" : "Dark"
              },
              {
                icon: Palette,
                label: "Theme Color",
                action: () => {
                  // 保存当前页面信息用于返回时恢复滚动位置
                  const currentUrl = window.location.href;
                  const currentScrollPosition = window.scrollY;
                  
                  // 保存返回URL和滚动位置到sessionStorage
                  sessionStorage.setItem('themeSelectorReturnUrl', currentUrl);
                  sessionStorage.setItem('themeSelectorScrollPosition', currentScrollPosition.toString());
                  
                  router.push(`/${locale}/theme-selector`);
                },
                showArrow: false,
                rightContent: (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500" />
                    <span className="capitalize">{theme}</span>
                  </div>
                )
              },
              { 
                icon: Globe, 
                label: "Language", 
                action: () => setShowLanguageModal(true), 
                showArrow: false,
                rightContent: locale === 'en' ? 'English' : locale === 'tl' ? 'Tagalog' : '中文'
              },
              { 
                icon: Headphones, 
                label: "Support Chat", 
                action: () => {
                  // 保存当前页面信息用于返回时恢复滚动位置
                  const currentUrl = window.location.href;
                  const currentScrollPosition = window.scrollY;
                  
                  // 保存返回URL和滚动位置到sessionStorage
                  sessionStorage.setItem('supportReturnUrl', currentUrl);
                  sessionStorage.setItem('supportScrollPosition', currentScrollPosition.toString());
                  
                  router.push(`/${locale}/support`);
                }, 
                color: "text-green-600" 
              },
            ]} />
             {isLoggedIn && (
              <MenuGroup items={[
                { icon: LogOut, label: "Logout", action: handleLogout, color: "text-red-500", danger: true },
              ]} />
             )}
          </div>
      )}

        {/* 其他 Tab 占位 */}
        {activeTab !== "account" && (
          <div className="flex justify-center items-center h-40 text-gray-400 dark:text-gray-600 text-sm">{activeTab} content coming soon...</div>
        )}
              </div>
              
      <UnifiedLanguageModal
        isOpen={showLanguageModal}
        onClose={() => setShowLanguageModal(false)}
      />
     </div>
   );
} 
