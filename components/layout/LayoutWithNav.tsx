"use client";

import { usePathname } from 'next/navigation';
import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';
import BackToTop from '@/components/common/BackToTop';
import Footer from '@/components/layout/Footer';
import DownloadFloatingBanner from '../common/DownloadFloatingBanner';
import { useDownloadBanner } from '@/hooks/useDownloadBanner';

export default function LayoutWithNav({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { showDownloadBanner, setShowDownloadBanner } = useDownloadBanner();
  
  const isAuth = pathname.includes("/auth");
  const isBrowseMenu = pathname.startsWith("/browse-menu");
  const isPromotions = pathname.startsWith("/promotions");
  const isPromotionDetail = /^\/promotions\/.+/.test(pathname);
  const isGameDetail = /^\/game/.test(pathname);
  const isSports = pathname.startsWith("/sports");
  const isCasino = pathname.startsWith("/casino");
  const isVipClub = pathname.includes("/vip-club");
  const isBetsHistory = pathname.includes("/bets-history");
  const isTransactions = pathname.startsWith("/transactions");
  const isDownloadApp = pathname.includes("/download-app");
  const isProfileEdit = pathname.startsWith("/profile-edit");
  const isLeaderboard = pathname.startsWith("/leaderboard");
  
  // 全屏覆盖页面：不显示任何全局导航组件
  const isFullScreenPage = isGameDetail || isPromotionDetail || isVipClub || isBetsHistory || isTransactions || isDownloadApp || isProfileEdit || isLeaderboard;
  
  // 在特定页面不显示下载横幅
  const hideDownloadBanner = isAuth || isDownloadApp || isProfileEdit;
  
  return (
    <div className={isFullScreenPage ? "h-screen flex flex-col" : "min-h-screen flex flex-col"}>
      {/* 全屏覆盖页面不渲染 Header */}
      {isFullScreenPage ? null : (!isAuth && <Header />)}
      <main className={isFullScreenPage ? "flex-1" : "flex-1 overflow-y-auto"}>{children}</main>
      {/* 全屏覆盖页面不渲染 Footer */}
      {!isAuth && !isBrowseMenu && !isPromotions && !isPromotionDetail && !isGameDetail && !isVipClub && !isBetsHistory && !isTransactions && <Footer />}
      {/* 全屏覆盖页面不渲染 BottomNav */}
      {!isAuth && !isPromotionDetail && !isVipClub && !isBetsHistory && !isTransactions && <BottomNav />}
      {/* 全屏覆盖页面不渲染 BackToTop */}
      {!isAuth && !isBrowseMenu && !isPromotionDetail && !isVipClub && !isBetsHistory && !isTransactions && <BackToTop />}
      
      {/* 下载悬浮横幅 - 优先级：合规弹窗 > 活动弹窗 > 下载横幅 */}
      {!hideDownloadBanner && showDownloadBanner && (
        <DownloadFloatingBanner
          isVisible={showDownloadBanner}
          onClose={() => setShowDownloadBanner(false)}
        />
      )}
    </div>
  );
} 