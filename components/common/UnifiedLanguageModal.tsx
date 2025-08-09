'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { Globe, Check, X } from 'lucide-react';
import { locales } from '@/i18n/config';
import { useState, useEffect } from 'react';

const languageNames = {
  'en': 'English',
  'tl': 'Tagalog',
  'zh': '中文 (Chinese)'
} as const;

const languageFlags = {
  'en': '🇺🇸',
  'tl': '🇵🇭', 
  'zh': '🇨🇳'
} as const;

interface UnifiedLanguageModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function UnifiedLanguageModal({ isOpen, onClose }: UnifiedLanguageModalProps) {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setIsVisible(true), 100);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [isOpen]);

  const switchTo = (nextLocale: string) => {
    if (!pathname) return;
    const segments = pathname.split('/');
    segments[1] = nextLocale;
    router.replace(segments.join('/'));
    try { 
      localStorage.setItem('locale', nextLocale); 
    } catch {}
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* 背景遮罩 */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* 模态框内容 */}
      <div 
        className={`relative bg-white dark:bg-gray-800 rounded-t-3xl w-full max-w-md mx-4 mb-0 transform transition-transform duration-300 ${
          isVisible ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        {/* 顶部拖拽指示器 */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-12 h-2.5 bg-gray-300 dark:bg-gray-600 rounded-full" />
        </div>
        
        {/* 标题栏 */}
        <div className="flex justify-between items-center px-6 pb-4">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Choose Language
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>
        
        {/* 语言选项列表 */}
        <div className="px-6 pb-6">
          <div className="space-y-3">
            {locales.map((code) => {
              const isSelected = locale === code;
              return (
                <button
                  key={code}
                  className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-200 ${
                    isSelected 
                      ? 'bg-blue-50 dark:bg-blue-900/30 border-2 border-blue-500 dark:border-blue-400' 
                      : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 border-2 border-transparent'
                  }`}
                  onClick={() => switchTo(code)}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">
                      {languageFlags[code as keyof typeof languageFlags]}
                    </span>
                    <div className="text-left">
                      <div className="font-medium text-gray-900 dark:text-white">
                        {languageNames[code as keyof typeof languageNames]}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {code.toUpperCase()}
                      </div>
                    </div>
                  </div>
                  {isSelected && (
                    <div className="w-6 h-6 rounded-full bg-blue-500 dark:bg-blue-400 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
        
        {/* 安全区域适配 */}
        <div className="h-6" />
      </div>
    </div>
  );
}
