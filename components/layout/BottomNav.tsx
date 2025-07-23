// components/layout/BottomNav.tsx
'use client'

import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Home, Dice5, User, Flame, ChevronRight } from 'lucide-react';

const navItems = [
  { name: 'Home', icon: Home, href: '/' },
  { name: 'Casino', icon: Dice5, href: '/casino' },
  { name: 'Lucky', icon: Flame, href: '/lucky' },
  { name: 'More', icon: ChevronRight, href: '/more' },
  { name: 'Account', icon: User, href: '/account' },
];

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (pathname === '/') {
      document.body.style.paddingBottom = '64px';
    } else {
      document.body.style.paddingBottom = '';
    }
  }, [pathname]);

  return (
    <nav className="fixed bottom-0 inset-x-0 h-16 bg-white border-t border-gray-200 flex items-center justify-around z-50 shadow-md">
      {navItems.map(({ name, icon: Icon, href }) => {
        const isActive = pathname === href;
        return (
          <button
            key={name}
            onClick={() => router.push(href)}
            className="flex flex-col items-center justify-center text-xs font-medium text-gray-600 hover:text-[#A259FF] transition"
          >
            <Icon className={`w-5 h-5 mb-0.5 ${isActive ? 'text-[#A259FF]' : ''}`} />
            <span className={isActive ? 'text-[#A259FF]' : ''}>{name}</span>
          </button>
        );
      })}
    </nav>
  );
}
