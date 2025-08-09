"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from '@/hooks/useAuth';
import { useLocale } from 'next-intl';

export default function TransactionsPage() {
  const router = useRouter();
  const locale = useLocale();
  const { isLoggedIn, isLoading } = useAuth();

  // 检查登录状态并重定向
  useEffect(() => {
    if (!isLoading) {
      if (!isLoggedIn) {
        router.push(`/${locale}/auth?mode=password`);
      } else {
        // 默认重定向到资金交易页面
        router.push(`/${locale}/transactions/funds`);
      }
    }
  }, [isLoggedIn, isLoading, router]);

  // 显示加载状态
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 mx-auto mb-4 border-blue-500"></div>
        <p className="text-gray-600 dark:text-gray-400">Redirecting...</p>
      </div>
    </div>
  );
} 