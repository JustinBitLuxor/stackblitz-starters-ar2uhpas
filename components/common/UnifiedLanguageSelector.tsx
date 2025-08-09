'use client';

import { useState, useEffect } from 'react';
import { X, Globe, ChevronDown } from 'lucide-react';
import { useTranslation, i18n } from 'next-i18next';
import { useTheme } from '@/theme/ThemeProvider';
import { getThemeStyle } from '@/utils/themeColors';
import { getThemeTextColor } from '@/utils/themeColors';

interface UnifiedLanguageSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onLanguageChange: (lang: 'en' | 'ph') => void;
  currentLanguage: 'en' | 'ph';
  triggerElement?: React.ReactNode;
}

const languages = [
  { code: 'en', label: 'English' },
  { code: 'ph', label: 'Filipino' },
];

export function UnifiedLanguageSelector({ 
  isOpen, 
  onClose, 
  onLanguageChange, 
  currentLanguage,
  triggerElement 
}: UnifiedLanguageSelectorProps) {
  const { t } = useTranslation('common');
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setIsVisible(true), 100);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [isOpen]);

  const handleLanguageChange = (lang: 'en' | 'ph') => {
    if (i18n) i18n.changeLanguage(lang);
    onLanguageChange(lang);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* 背景遮罩 */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* 底部弹窗 */}
      <div className={`relative w-full max-w-[430px] bg-white dark:bg-gray-900 rounded-t-3xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl transition-all duration-300 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      }`}>
        {/* 顶部拖拽指示器 */}
        <div className="flex justify-center pt-4 pb-2">
          <div className="w-12 h-2.5 bg-gray-300 dark:bg-gray-600 rounded-full" />
        </div>
        
        {/* 标题栏 */}
        <div className="flex items-center justify-between px-6 pb-4">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            {t('misc.chooseLanguage') || 'Select Language'}
          </h1>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        
        {/* 语言列表 */}
        <div className="px-6 pb-6">
          <div className="space-y-3">
            {languages.map((lang) => {
              const isSelected = currentLanguage === lang.code;
              return (
                <button
                  key={lang.code}
                  className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-200 ${
                    isSelected 
                      ? 'shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] border-2' 
                      : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 border-2 border-transparent'
                  }`}
                  style={{
                    borderColor: isSelected ? getThemeStyle(theme).primary : 'transparent',
                    backgroundColor: isSelected ? `${getThemeStyle(theme).primary}10` : undefined,
                  }}
                  onClick={() => handleLanguageChange(lang.code as 'en' | 'ph')}
                >
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="font-medium text-gray-900 dark:text-white">{lang.label}</span>
                  </div>
                  {isSelected && (
                    <div 
                      className="w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: getThemeStyle(theme).primary }}
                    >
                      <div className="w-2 h-2 rounded-full bg-white" />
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

// 触发器组件
export function LanguageTrigger({ 
  currentLanguage, 
  onClick 
}: { 
  currentLanguage: 'en' | 'ph'; 
  onClick: () => void;
}) {
  const current = languages.find(l => l.code === currentLanguage) || languages[0];
  
  return (
    <button
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-gray-700 text-sm font-medium shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm hover:bg-gray-50 transition-colors"
      onClick={onClick}
    >
      <Globe className="w-4 h-4" />
      {current.label}
      <ChevronDown className="w-4 h-4" />
    </button>
  );
} 