'use client';

import { useState, useEffect } from 'react';

interface UseDownloadBannerReturn {
  showDownloadBanner: boolean;
  setShowDownloadBanner: (show: boolean) => void;
  shouldShowDownloadBanner: boolean;
}

export const useDownloadBanner = (): UseDownloadBannerReturn => {
  const [showDownloadBanner, setShowDownloadBanner] = useState(false);
  const [hasShownToday, setHasShownToday] = useState(false);

  useEffect(() => {
    // 检查今天是否已经显示过
    const today = new Date().toDateString();
    const lastShown = localStorage.getItem('download_banner_last_shown');
    
    if (lastShown === today) {
      setHasShownToday(true);
    }
  }, []);

  // 检查是否应该显示下载横幅
  const shouldShowDownloadBanner = (): boolean => {
    // 如果今天已经显示过，不显示
    if (hasShownToday) return false;

    // 检查是否已经安装了 PWA
    if (window.matchMedia('(display-mode: standalone)').matches) {
      return false;
    }

    // 检查是否在移动设备上
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (!isMobile) return false;

    // 检查是否已经关闭过
    const isDismissed = localStorage.getItem('download_banner_dismissed') === 'true';
    if (isDismissed) return false;

    return true;
  };

  // 显示下载横幅
  const showBanner = () => {
    if (shouldShowDownloadBanner()) {
      setShowDownloadBanner(true);
      // 记录今天已经显示过
      const today = new Date().toDateString();
      localStorage.setItem('download_banner_last_shown', today);
    }
  };

  // 关闭下载横幅
  const hideBanner = () => {
    setShowDownloadBanner(false);
    localStorage.setItem('download_banner_dismissed', 'true');
  };

  // 延迟显示下载横幅（在合规弹窗和活动弹窗之后）
  useEffect(() => {
    const timer = setTimeout(() => {
      showBanner();
    }, 3000); // 3秒后显示

    return () => clearTimeout(timer);
  }, []);

  return {
    showDownloadBanner,
    setShowDownloadBanner: (show: boolean) => {
      if (show) {
        showBanner();
      } else {
        hideBanner();
      }
    },
    shouldShowDownloadBanner: shouldShowDownloadBanner(),
  };
}; 