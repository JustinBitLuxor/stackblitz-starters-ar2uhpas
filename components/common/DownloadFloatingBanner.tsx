'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { X, Download, Gift, Smartphone } from 'lucide-react';
import { useTheme } from '@/theme/ThemeProvider';
import { useLocale } from 'next-intl';
import Image from 'next/image';
import clsx from 'clsx';

interface DownloadFloatingBannerProps {
  isVisible: boolean;
  onClose: () => void;
}

export default function DownloadFloatingBanner({ isVisible, onClose }: DownloadFloatingBannerProps) {
  const router = useRouter();
  const locale = useLocale();
  const { colorMode } = useTheme();
  const [isPWAInstallable, setIsPWAInstallable] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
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
        onClose();
      }
    }
  };

  const handleAppStoreDownload = () => {
    window.open('https://apps.apple.com/app/king-vip/id123456789', '_blank');
    onClose();
  };

  const handleGooglePlayDownload = () => {
    window.open('https://play.google.com/store/apps/details?id=com.kingvip.app', '_blank');
    onClose();
  };

  const handleDownloadPage = () => {
    router.push(`/${locale}/download-app`);
    onClose();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 z-40 animate-slide-up">
      <div className={clsx(
        "rounded-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl border overflow-hidden",
        colorMode === "dark" 
          ? "bg-gray-800 border-gray-700" 
          : "bg-white border-gray-200"
      )}>
        {/* 关闭按钮 */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-1 rounded-full bg-black/20 hover:bg-black/30 transition-colors"
        >
          <X className="w-4 h-4 text-white" />
        </button>

        {/* 主要内容 */}
        <div className="relative">
          {/* 背景渐变 */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-90" />
          
          {/* 内容 */}
          <div className="relative p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Smartphone className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Gift className="w-4 h-4 text-yellow-300" />
                  <span className="text-white font-bold text-sm">Download Bonus</span>
                </div>
                <p className="text-white/90 text-xs">
                  Get <span className="font-bold">₱1,888</span> + <span className="font-bold">50 Free Spins</span>
                </p>
              </div>
            </div>

            {/* 下载按钮组 */}
            <div className="flex gap-2">
              {isPWAInstallable && (
                <button
                  onClick={handlePWAInstall}
                  className="flex-1 bg-white/20 hover:bg-white/30 text-white py-2 px-3 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1"
                >
                  <Download className="w-3 h-3" />
                  Install
                </button>
              )}
              
              <button
                onClick={handleAppStoreDownload}
                className="flex-1 bg-black/20 hover:bg-black/30 text-white py-2 px-3 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1"
              >
                <Image src="/images/app-store-icon.png" alt="App Store" width={12} height={12} className="rounded" />
                iOS
              </button>
              
              <button
                onClick={handleGooglePlayDownload}
                className="flex-1 bg-green-600/20 hover:bg-green-600/30 text-white py-2 px-3 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1"
              >
                <Image src="/images/google-play-icon.png" alt="Google Play" width={12} height={12} className="rounded" />
                Android
              </button>
              
              <button
                onClick={handleDownloadPage}
                className="flex-1 bg-white/20 hover:bg-white/30 text-white py-2 px-3 rounded-lg text-xs font-medium transition-colors"
              >
                More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 