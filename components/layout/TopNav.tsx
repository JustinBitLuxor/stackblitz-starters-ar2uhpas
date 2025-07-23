'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { cn } from '@/utils/format';
import { navGroups } from '@/constants/navConfig';

export default function TopNav() {
  const router = useRouter();
  const pathname = usePathname();
  const [activeGroup, setActiveGroup] = useState('');

  useEffect(() => {
    const group = navGroups.find(g => pathname.startsWith(g.basePath));
    if (group) setActiveGroup(group.key);
  }, [pathname]);

  if (!activeGroup) return null;
  const tabs = navGroups.find(g => g.key === activeGroup)?.items || [];

  return (
    <div className="w-full bg-white sticky top-0 z-30 shadow-sm border-b border-gray-100">
      <div className="max-w-[390px] mx-auto px-4">
        <div className="flex items-center justify-between h-10">
          {tabs.map(tab => (
            <button
              key={tab.label}
              onClick={() => router.push(tab.href)}
              className={cn(
                'relative text-sm font-medium px-2 py-1 transition-colors',
                pathname === tab.href
                  ? 'text-[#A259FF] font-bold'
                  : 'text-gray-500 hover:text-[#A259FF]'
              )}
            >
              {tab.label}
              {pathname === tab.href && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-6 rounded-full bg-[#A259FF]" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
