"use client";
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { 
  User, Crown, Gift, Smartphone, ChevronRight, Play, 
  Wallet, Trophy, Settings, Headphones, HelpCircle, Globe,
  Star, Download, Zap, Shield
} from 'lucide-react';

export default function AccountPage() {
  const { user, isLoggedIn } = useAuth();
  const router = useRouter();
  const locale = useLocale();

  // 快捷功能按钮数据
  const quickActions = [
    { icon: Wallet, label: 'Wallet', color: 'text-blue-600' },
    { icon: Trophy, label: 'Rewards', color: 'text-yellow-600' },
    { icon: Settings, label: 'Settings', color: 'text-gray-600' },
    { icon: Headphones, label: 'Support', color: 'text-green-600' }
  ];

  // 最近游戏数据
  const recentGames = [
    { id: 1, title: 'Book of Dead', provider: 'Play\'n GO', image: '/games/book-of-dead.jpg' },
    { id: 2, title: 'Starburst', provider: 'NetEnt', image: '/games/starburst.jpg' },
    { id: 3, title: 'Gonzo\'s Quest', provider: 'NetEnt', image: '/games/gonzos-quest.jpg' },
    { id: 4, title: 'Mega Fortune', provider: 'NetEnt', image: '/games/mega-fortune.jpg' }
  ];

  // 功能菜单数据
  const menuItems = [
    { icon: Gift, label: 'Discover Loyalty Benefits', color: 'text-purple-600' },
    { icon: Star, label: 'Promotions', color: 'text-yellow-600' },
    { icon: Crown, label: 'VIP Club', color: 'text-orange-600' },
    { icon: Download, label: 'Download App', color: 'text-blue-600' }
  ];

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6">
      <div className="max-w-[430px] mx-auto space-y-4">
        
        {/* 顶部用户卡片 */}
        <div className="bg-white rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm p-6">
          <div className="flex items-center gap-4">
            {/* 头像区域 */}
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-2xl font-bold text-white">
              {isLoggedIn ? (user?.username?.charAt(0).toUpperCase() || 'U') : '?'}
            </div>
            
            <div className="flex-1">
              <h1 className="text-xl font-bold text-gray-900">
                {isLoggedIn ? (user?.username || 'User Name') : 'Guest User'}
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                  Gold Level
                </span>
                <span className="text-xs text-gray-500">Play to unlock level</span>
              </div>
            </div>
          </div>
        </div>

        {/* 快捷功能按钮区 */}
        <div className="bg-white rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm p-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-4 gap-3">
            {quickActions.map((action, index) => (
              <button
                key={index}
                className="bg-gray-50 rounded-xl py-3 text-center shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm hover:bg-gray-100 transition-colors"
              >
                <action.icon className={`w-6 h-6 mx-auto ${action.color}`} />
                <p className="text-xs text-gray-600 mt-1">{action.label}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Recently Play 模块 */}
        <div className="bg-white rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm p-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recently Played</h2>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {recentGames.map((game) => (
              <div key={game.id} className="flex-shrink-0 w-32 rounded-lg overflow-hidden relative group">
                {/* 游戏图片占位符 */}
                <div className="w-full h-20 bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                  <Play className="w-8 h-8 text-white opacity-80" />
                </div>
                
                {/* 底部信息层 */}
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 p-2">
                  <p className="text-xs text-white font-medium truncate">{game.title}</p>
                  <p className="text-xs text-gray-300">{game.provider}</p>
                </div>
                
                {/* 播放按钮 */}
                <div className="absolute top-2 right-2 w-6 h-6 bg-white bg-opacity-90 rounded-full flex items-center justify-center">
                  <ChevronRight className="w-3 h-3 text-gray-700" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 功能菜单卡片列表 */}
        <div className="bg-white rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm p-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Account Features</h2>
          <div className="space-y-2">
            {menuItems.map((item, index) => (
              <button
                key={index}
                className="w-full bg-white px-4 py-3 rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm flex justify-between items-center hover:bg-gray-50 transition-colors"
                onClick={() => {
                  if (item.label === 'VIP Club') {
                    router.push(`/${locale}/vip-club`);
                  }
                }}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                  <span className="text-sm font-medium text-gray-900">{item.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
            ))}
          </div>
        </div>

        {/* 额外功能菜单 */}
        <div className="bg-white rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm p-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Support & Settings</h2>
          <div className="space-y-2">
            <button className="w-full bg-white px-4 py-3 rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm flex justify-between items-center hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <Headphones className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-900">Live Support</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
            
            <button className="w-full bg-white px-4 py-3 rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm flex justify-between items-center hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-900">FAQ & Help</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
            
            <button className="w-full bg-white px-4 py-3 rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm flex justify-between items-center hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-medium text-gray-900">Language</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
            
            <button className="w-full bg-white px-4 py-3 rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm flex justify-between items-center hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">Privacy Policy</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
} 