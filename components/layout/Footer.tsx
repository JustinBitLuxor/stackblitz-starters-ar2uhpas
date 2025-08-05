'use client';

import { useState } from 'react';
import { ChevronRight, X, Globe, ChevronDown } from 'lucide-react';
import { useTranslation, i18n } from 'next-i18next';
import { useTheme } from '@/theme/ThemeProvider';
import { UnifiedLanguageSelector, LanguageTrigger } from '@/components/common/UnifiedLanguageSelector';

const paymentRow1 = [
  '/images/footer/payment/gcash.png',
  '/images/footer/payment/maya.png',
  '/images/footer/payment/union_bank.png',
];
const paymentRow2 = ['/images/footer/payment/bank.png'];
const responsibleImages = [
  '/images/footer/Responsible Gaming/pagcor.webp',
  '/images/footer/Responsible Gaming/bmm.webp',
  '/images/footer/Responsible Gaming/21_age.webp',
];
const socialLinks = [
  { href: '#', icon: '/images/footer/follow_us/telegram-new.avif', label: 'Telegram' },
  { href: '#', icon: '/images/footer/follow_us/viber.webp', label: 'Viber' },
  { href: '#', icon: '/images/footer/follow_us/youtube.png', label: 'YouTube' },
  { href: '#', icon: '/images/footer/follow_us/x.png', label: 'X' },
  { href: '#', icon: '/images/footer/follow_us/instagram-new.png', label: 'Instagram' },
  { href: '#', icon: '/images/footer/follow_us/tiktok.svg', label: 'TikTok' },
];
const accordionData = [
  {
    title: 'Games',
    content: [
      { label: 'Slots', href: '#' },
      { label: 'Live Casino', href: '#' },
      { label: 'Sports', href: '#' },
    ],
  },
  {
    title: 'About',
    content: [
      { label: 'About Us', href: '#' },
      { label: 'Responsible Gaming', href: '#' },
      { label: 'Affiliate', href: '#' },
    ],
  },
  {
    title: 'Info',
    content: [
      { label: 'Help Center', href: '#' },
      { label: 'Contact Us', href: '#' },
      { label: 'Terms & Conditions', href: '#' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'AML Policy', href: '#' },
    ],
  },
];

function Accordion({ data }: { data: typeof accordionData }) {
  const { theme } = useTheme();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-3">
      {data.map((item, idx) => (
        <div key={item.title} className="bg-gray-50 dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition hover:-translate-y-0.5">
          <button
            className="w-full flex justify-between items-center px-4 py-3 font-semibold text-gray-800 dark:text-white text-[14px]"
            onClick={() => setOpen(open === idx ? null : idx)}
            aria-expanded={open === idx}
          >
            {item.title}
            <ChevronRight className={`w-4 h-4 transition-transform ${open === idx ? 'rotate-90' : ''}`} />
          </button>
          {open === idx && (
            <ul className="px-4 pb-3 space-y-1 text-[13px] text-gray-600 dark:text-gray-300">
              {item.content.map(link => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-[--theme-accent] transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Footer() {
  const { t } = useTranslation('common');
  const [lang, setLang] = useState<'en' | 'ph'>('en');
  const [showLanguageSelector, setShowLanguageSelector] = useState(false);

  const handleLanguageChange = (newLang: 'en' | 'ph') => {
    setLang(newLang);
  };

  return (
    <footer className="bg-white text-[11px] text-gray-500 px-0 pt-6 pb-20 border-t border-gray-100 mt-8 dark:bg-gray-900 dark:text-gray-400">
      <div className="max-w-[430px] mx-auto px-4 space-y-6">
        <Accordion data={accordionData} />

        <div className="py-3 border-b border-gray-100 dark:border-gray-700 space-y-1 px-6">
          {[paymentRow1, paymentRow2].map((row, idx) => (
            <div key={idx} className="flex items-center justify-center gap-3">
              {row.map(src => (
                <img key={src} src={src} alt="Payment" className="h-5 object-contain" />
              ))}
            </div>
          ))}
        </div>

        <div className="py-4 border-b border-gray-100 dark:border-gray-700 text-center">
          <div className="text-xs font-semibold text-gray-700 dark:text-gray-200 mb-2">{t('footer.responsible')}</div>
          <div className="flex justify-center gap-3">
            {responsibleImages.map(src => (
              <img key={src} src={src} alt="Responsible" className="h-5" />
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-4 py-4">
          {socialLinks.map(link => (
            <a key={link.label} href={link.href} aria-label={link.label} className="group">
              <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white dark:bg-gray-800 shadow hover:scale-110 transition-transform">
                <img src={link.icon} alt={link.label} className="h-5 w-5 object-contain" />
              </span>
            </a>
          ))}
        </div>

        <div className="relative flex justify-center items-center pt-2">
          <LanguageTrigger 
            currentLanguage={lang} 
            onClick={() => setShowLanguageSelector(true)} 
          />
        </div>

        <div className="text-center text-[10px] text-gray-400 dark:text-gray-500 pt-4 space-y-1 leading-snug">
          <div>King.ph is operated under license by KING VIP Technology Ltd.</div>
          <div>{t('footer.licensed')}</div>
          <div className="pt-1">&copy; {new Date().getFullYear()} KING.PH. {t('footer.copyright')}</div>
        </div>
      </div>

      <UnifiedLanguageSelector
        isOpen={showLanguageSelector}
        onClose={() => setShowLanguageSelector(false)}
        onLanguageChange={handleLanguageChange}
        currentLanguage={lang}
      />
    </footer>
  );
}
