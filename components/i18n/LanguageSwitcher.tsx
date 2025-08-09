'use client';
import {usePathname, useRouter} from 'next/navigation';
import {useLocale} from 'next-intl';
import { locales } from '@/i18n/config';

const languageNames = {
  'en': 'English',
  'tl': 'Tagalog',
  'zh': '中文'
} as const;

export default function LanguageSwitcher(){
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  
  const switchTo = (nextLocale: string) => {
    if (!pathname) return;
    const segments = pathname.split('/');
    segments[1] = nextLocale;
    router.replace(segments.join('/'));
    try { 
      localStorage.setItem('locale', nextLocale); 
    } catch {}
  };
  
  return (
    <div className="flex items-center gap-1 rounded-full bg-gray-100 px-1 py-1 text-xs dark:bg-gray-800/80 dark:ring-1 dark:ring-white/10">
      {locales.map(code => (
        <button 
          key={code} 
          onClick={() => switchTo(code)}
          className={`rounded-full px-2 py-1 transition-colors ${
            locale === code
              ? 'bg-white text-gray-900 dark:bg-gray-700 dark:text-white'
              : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
          }`}
          title={languageNames[code as keyof typeof languageNames]}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

