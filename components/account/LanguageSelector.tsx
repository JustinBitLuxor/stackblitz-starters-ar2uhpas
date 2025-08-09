'use client';

import { useState } from 'react';
import { X, Globe } from 'lucide-react';

interface LanguageSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onLanguageChange: (lang: 'en' | 'ph') => void;
  currentLanguage: 'en' | 'ph';
}

const languages = [
  { code: 'en', label: 'English' },
  { code: 'ph', label: 'Filipino' },
];

export function LanguageSelector({ isOpen, onClose, onLanguageChange, currentLanguage }: LanguageSelectorProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end">
      {/* 背景遮罩 */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* 底部弹窗 */}
      <div className="relative w-full bg-white dark:bg-gray-900 rounded-t-3xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl animate-slideUp">
        {/* 顶部拖拽指示器 */}
        <div className="flex justify-center pt-4 pb-2">
          <div className="w-12 h-2.5 bg-gray-300 dark:bg-gray-600 rounded-full" />
        </div>
        
        {/* 标题栏 */}
        <div className="flex items-center justify-between px-6 pb-4">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Select Language</h1>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        
        {/* 语言列表 */}
        <div className="px-6 pb-6">
          <div className="space-y-2">
            {languages.map((lang) => {
              const isSelected = currentLanguage === lang.code;
              return (
                <button
                  key={lang.code}
                  className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                    isSelected 
                      ? 'bg-gray-100 dark:bg-gray-800 border-2 border-purple-500' 
                      : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                  onClick={() => {
                    onLanguageChange(lang.code as 'en' | 'ph');
                    onClose();
                  }}
                >
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-gray-600" />
                    <span className="font-medium text-gray-900 dark:text-white">{lang.label}</span>
                  </div>
                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center">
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