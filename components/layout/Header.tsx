'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { ArrowLeft, Bell, Search, User, Plus, Headphones } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations();
  const { isLoggedIn } = useAuth();

  // 打开第三方客服
  const openCustomerService = () => {
    if (typeof window !== 'undefined' && (window as any).Tawk_API) {
      (window as any).Tawk_API.maximize();
    }
  };

  // 获取页面信息
  const getPageInfo = () => {
    if (pathname.includes('/rewards')) {
      return {
        title: 'Rewards',
        showBack: false,
        actions: isLoggedIn ? (
          <div className="flex items-center gap-1">
            {/* 客服按钮 */}
            <button 
              onClick={openCustomerService}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <Headphones className="h-5 w-5 text-gray-600" />
            </button>
            {/* 通知按钮 */}
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <Bell className="h-5 w-5 text-gray-600" />
            </button>
            {/* 用户按钮 */}
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <User className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-1">
            {/* 未登录：登录按钮 */}
            <button 
              onClick={() => router.push(`/${pathname.split('/')[1]}/auth`)}
              className="bg-blue-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-blue-600 transition-colors"
            >
              登录
            </button>
            {/* 客服按钮 */}
            <button 
              onClick={openCustomerService}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <Headphones className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        )
      };
    }

    if (pathname.includes('/wallet')) {
      return {
        title: 'Wallet',
        showBack: true,
        actions: (
          <button 
            onClick={openCustomerService}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <Headphones className="h-5 w-5 text-gray-600" />
          </button>
        )
      };
    }

    if (pathname.includes('/promotions')) {
      return {
        title: 'Promotions',
        showBack: false,
        actions: (
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <Search className="h-5 w-5 text-gray-600" />
          </button>
        )
      };
    }

    if (pathname.includes('/profile') || pathname.includes('/my') || pathname.includes('/account')) {
      return {
        title: 'My Account',
        showBack: false,
        actions: (
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <Bell className="h-5 w-5 text-gray-600" />
          </button>
        )
      };
    }

    if (pathname.includes('/casino')) {
      return {
        title: 'Casino',
        showBack: false,
        actions: (
          <div className="flex items-center gap-1">
            {/* 存款按钮 */}
            <button 
              onClick={() => router.push(`/${pathname.split('/')[1]}/wallet`)}
              className="flex items-center gap-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1.5 rounded-full text-sm font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-200 shadow-sm"
            >
              <Plus className="h-4 w-4" />
              <span>存款</span>
            </button>
            {/* 客服按钮 */}
            <button 
              onClick={openCustomerService}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <Headphones className="h-5 w-5 text-gray-600" />
            </button>
            {/* 搜索按钮 */}
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <Search className="h-5 w-5 text-gray-600" />
            </button>
            {/* 用户按钮 */}
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <User className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        )
      };
    }

    if (pathname.includes('/sports')) {
      return {
        title: 'Sports',
        showBack: false,
        actions: (
          <div className="flex items-center gap-1">
            {/* 存款按钮 */}
            <button 
              onClick={() => router.push(`/${pathname.split('/')[1]}/wallet`)}
              className="flex items-center gap-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1.5 rounded-full text-sm font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-200 shadow-sm"
            >
              <Plus className="h-4 w-4" />
              <span>存款</span>
            </button>
            {/* 客服按钮 */}
            <button 
              onClick={openCustomerService}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <Headphones className="h-5 w-5 text-gray-600" />
            </button>
            {/* 搜索按钮 */}
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <Search className="h-5 w-5 text-gray-600" />
            </button>
            {/* 用户按钮 */}
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <User className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        )
      };
    }

    // 默认首页
    return {
      title: 'KING.VIP',
      showBack: false,
      actions: isLoggedIn ? (
        <div className="flex items-center gap-1">
          {/* 存款按钮 */}
          <button 
            onClick={() => router.push(`/${pathname.split('/')[1]}/wallet`)}
            className="flex items-center gap-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1.5 rounded-full text-sm font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-200 shadow-sm"
          >
            <Plus className="h-4 w-4" />
            <span>存款</span>
          </button>
          {/* 客服按钮 */}
          <button 
            onClick={openCustomerService}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <Headphones className="h-5 w-5 text-gray-600" />
          </button>
          {/* 搜索按钮 */}
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <Search className="h-5 w-5 text-gray-600" />
          </button>
          {/* 通知按钮 */}
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <Bell className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-1">
          {/* 未登录：注册按钮 */}
          <button 
            onClick={() => router.push(`/${pathname.split('/')[1]}/auth?mode=register`)}
            className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-200"
          >
            注册
          </button>
          {/* 未登录：登录按钮 */}
          <button 
            onClick={() => router.push(`/${pathname.split('/')[1]}/auth`)}
            className="bg-blue-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-blue-600 transition-colors"
          >
            登录
          </button>
          {/* 客服按钮 */}
          <button 
            onClick={openCustomerService}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <Headphones className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      )
    };
  };

  const { title, showBack, actions } = getPageInfo();

  return (
    <header className="fixed top-0 left-0 w-full z-30 bg-white border-b border-gray-200 h-14 flex items-center">
      <div className="max-w-[430px] mx-auto px-4 w-full flex items-center justify-between h-full">
        {/* 左侧 - 返回按钮或标题 */}
        <div className="flex items-center">
          {showBack ? (
            <button 
              onClick={() => router.back()}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors mr-2"
            >
              <ArrowLeft className="h-5 w-5 text-gray-900" />
            </button>
          ) : null}
          
          {title && (
            <h1 className="text-lg font-bold text-gray-900">{title}</h1>
          )}
        </div>

        {/* 右侧 - 操作按钮 */}
        <div className="flex items-center">
          {actions}
        </div>
      </div>
    </header>
  );
}