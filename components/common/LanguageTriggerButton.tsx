'use client';

import { Globe, ChevronDown } from 'lucide-react';
import { useLocale } from 'next-intl';

const languageNames = {
  'en': 'English',
  'tl': 'Tagalog',
  'zh': '中文'
} as const;

const languageFlags = {
  'en': '🇺🇸',
  'tl': '🇵🇭', 
  'zh': '🇨🇳'
} as const;

interface LanguageTriggerButtonProps {
  onClick: () => void;
  variant?: 'default' | 'compact';
  className?: string;
}

export default function LanguageTriggerButton({ 
  onClick, 
  variant = 'default',
  className = '' 
}: LanguageTriggerButtonProps) {
  const locale = useLocale();
  const currentLanguage = languageNames[locale as keyof typeof languageNames];
  const currentFlag = languageFlags[locale as keyof typeof languageFlags];

  if (variant === 'compact') {
    return (
      <button
        onClick={onClick}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${className}`}
      >
        <span className="text-lg">{currentFlag}</span>
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {currentLanguage}
        </span>
        <ChevronDown className="w-4 h-4 text-gray-500 dark:text-gray-400" />
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm ${className}`}
    >
      <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400" />
      <div className="flex items-center gap-2">
        <span className="text-xl">{currentFlag}</span>
        <span className="font-medium text-gray-900 dark:text-white">
          {currentLanguage}
        </span>
      </div>
      <ChevronDown className="w-4 h-4 text-gray-500 dark:text-gray-400 ml-auto" />
    </button>
  );
}
