import React from 'react';
import { useVip } from '@/hooks/useVip';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { LogOut, User, Crown, Users, Gift, Headphones, HelpCircle, Smartphone, Globe } from 'lucide-react';

const Sidebar: React.FC = () => {
  const { user, isLoggedIn, logout } = useVip();
  const router = useRouter();
  const locale = useLocale();

  const handleLogout = () => {
    logout();
    // 强制刷新页面以确保状态更新
    window.location.reload();
  };

  return (
    <aside className="w-full max-w-[430px] mx-auto bg-white rounded-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] p-4 flex flex-col gap-4 mt-4">
      {/* 用户信息 */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-purple-800 flex items-center justify-center text-2xl font-bold text-white">
          {user?.username?.charAt(0).toUpperCase() || 'U'}
        </div>
        <div>
          <div className="font-bold text-lg">{user?.username || 'User Name'}</div>
          <div className="text-xs text-gray-400">
            {isLoggedIn ? 'VIP Member' : 'Guest User'}
          </div>
        </div>
      </div>

      {/* 导航菜单 */}
      <nav className="flex flex-col gap-2 flex-1">
        <button className="w-full text-left py-2 px-3 rounded-lg hover:bg-purple-50 font-medium flex items-center gap-2">
          <User className="w-4 h-4" />
          Account
        </button>
        <button 
          className="w-full text-left py-2 px-3 rounded-lg hover:bg-purple-50 font-medium flex items-center gap-2"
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
          <Crown className="w-4 h-4" />
          VIP Club
        </button>
        <button className="w-full text-left py-2 px-3 rounded-lg hover:bg-purple-50 font-medium flex items-center gap-2">
          <Users className="w-4 h-4" />
          Affiliate Program
        </button>
        <button className="w-full text-left py-2 px-3 rounded-lg hover:bg-purple-50 font-medium flex items-center gap-2">
          <Gift className="w-4 h-4" />
          Promotions
        </button>
        <button className="w-full text-left py-2 px-3 rounded-lg hover:bg-purple-50 font-medium flex items-center gap-2">
          <Headphones className="w-4 h-4" />
          Support Chat
        </button>
        <button className="w-full text-left py-2 px-3 rounded-lg hover:bg-purple-50 font-medium flex items-center gap-2">
          <HelpCircle className="w-4 h-4" />
          FAQ
        </button>
        <button className="w-full text-left py-2 px-3 rounded-lg hover:bg-purple-50 font-medium flex items-center gap-2">
          <Smartphone className="w-4 h-4" />
          Download App
        </button>
        <button className="w-full text-left py-2 px-3 rounded-lg hover:bg-purple-50 font-medium flex items-center gap-2">
          <Globe className="w-4 h-4" />
          Change Language
        </button>
      </nav>

      {/* 登出按钮 - 只在登录状态显示 */}
      {isLoggedIn && (
        <div className="border-t border-gray-100 pt-4">
          <button 
            onClick={handleLogout}
            className="w-full text-left py-2 px-3 rounded-lg hover:bg-red-50 font-medium flex items-center gap-2 text-red-600 hover:text-red-700 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      )}
    </aside>
  );
};

export default Sidebar; 