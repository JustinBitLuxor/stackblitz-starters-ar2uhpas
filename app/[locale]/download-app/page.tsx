'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Download, Smartphone, Globe, Gift, Star } from 'lucide-react';
import { useTheme } from '@/theme/ThemeProvider';
import { useVip } from '@/hooks/useVip';
import Image from 'next/image';
import clsx from 'clsx';

export default function DownloadAppPage() {
  const router = useRouter();
  const { colorMode } = useTheme();
  const { isLoggedIn } = useVip();
  const [mounted, setMounted] = useState(false);
  const [isPWAInstallable, setIsPWAInstallable] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    
    // 检测 PWA 安装能力
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsPWAInstallable(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // 检测是否已经安装
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsPWAInstallable(false);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handlePWAInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
        setIsPWAInstallable(false);
      }
    }
  };

  const handleAppStoreDownload = () => {
    // iOS App Store
    window.open('https://apps.apple.com/app/king-vip/id123456789', '_blank');
  };

  const handleGooglePlayDownload = () => {
    // Google Play Store
    window.open('https://play.google.com/store/apps/details?id=com.kingvip.app', '_blank');
  };

  if (!mounted) return null;

  return (
    <div className={clsx("fixed inset-0 z-50 flex flex-col transition-colors duration-200", colorMode === "dark" ? "bg-gray-900" : "bg-white")}>
      {/* 顶部导航 */}
      <div className={clsx("flex items-center justify-between p-4 border-b transition-colors", colorMode === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200")}>
        <button onClick={() => router.back()} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
          <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
        <h1 className="text-lg font-bold text-gray-900 dark:text-white">Download App</h1>
        <div className="w-10" /> {/* 占位 */}
      </div>

      {/* 主要内容 */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        {/* App Logo */}
        <div className="mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl">
            <Smartphone className="w-12 h-12 text-white" />
          </div>
        </div>

        {/* 标题 */}
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 text-center">
          Get KING.VIP App
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-center mb-8 max-w-sm">
          Download our app for the best gaming experience with exclusive bonuses and faster access
        </p>

        {/* 下载奖励 */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 mb-8 w-full max-w-sm">
          <div className="flex items-center gap-3 mb-3">
            <Gift className="w-6 h-6 text-white" />
            <span className="text-white font-bold text-lg">Download Bonus</span>
          </div>
          <p className="text-white/90 text-sm">
            Get <span className="font-bold">₱1,888</span> welcome bonus + <span className="font-bold">50 Free Spins</span> when you download and register
          </p>
        </div>

        {/* 下载选项 */}
        <div className="space-y-4 w-full max-w-sm">
          {/* PWA 安装 */}
          {isPWAInstallable && (
            <button
              onClick={handlePWAInstall}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 px-6 rounded-2xl font-bold text-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl transition-all duration-200 flex items-center justify-center gap-3"
            >
              <Download className="w-6 h-6" />
              Install App (PWA)
            </button>
          )}

          {/* iOS App Store */}
          <button
            onClick={handleAppStoreDownload}
            className="w-full bg-black text-white py-4 px-6 rounded-2xl font-bold text-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl transition-all duration-200 flex items-center justify-center gap-3"
          >
            <Image src="/images/app-store-icon.png" alt="App Store" width={24} height={24} className="rounded" />
            Download for iOS
          </button>

          {/* Google Play Store */}
          <button
            onClick={handleGooglePlayDownload}
            className="w-full bg-green-600 text-white py-4 px-6 rounded-2xl font-bold text-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl transition-all duration-200 flex items-center justify-center gap-3"
          >
            <Image src="/images/google-play-icon.png" alt="Google Play" width={24} height={24} className="rounded" />
            Download for Android
          </button>

          {/* 继续使用网页版 */}
          <button
            onClick={() => router.back()}
            className="w-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 py-4 px-6 rounded-2xl font-medium transition-all duration-200 flex items-center justify-center gap-3"
          >
            <Globe className="w-5 h-5" />
            Continue on Web
          </button>
        </div>

        {/* 功能特色 */}
        <div className="mt-8 grid grid-cols-2 gap-4 w-full max-w-sm">
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-2">
              <Star className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400">Exclusive Bonuses</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-2">
              <Smartphone className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400">Faster Access</p>
          </div>
        </div>
      </div>
    </div>
  );
} 