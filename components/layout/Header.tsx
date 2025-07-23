// 文件路径：components/layout/Header.tsx

'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  if (!isHome) return null;

  return (
    <header className="h-14 w-full px-4 flex items-center justify-between border-b border-gray-200 bg-white sticky top-0 z-50">
      <Image
        src="/logo.svg"
        alt="KING.VIP logo"
        width={110}
        height={28}
        className="object-contain h-6"
        priority
      />
      <Link href="/account" className="text-[#A259FF] text-sm font-semibold">
        Sign In
      </Link>
    </header>
  );
}
