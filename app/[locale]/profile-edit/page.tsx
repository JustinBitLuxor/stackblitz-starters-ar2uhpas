'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/theme/ThemeProvider';
import { useLocale } from 'next-intl';
import { ChevronLeft, Check, Edit3 } from 'lucide-react';
import Image from 'next/image';
import clsx from 'clsx';

// 头像列表
const avatarList = [
  '/images/vip/persona/8fcfd0d02a3d367898f49563faa1e532.avif',
  '/images/vip/persona/215c193590b4272538e4e553b1144e58.avif',
  '/images/vip/persona/6f1cf1f301d4a46a0555315fa91f116e.avif',
  '/images/vip/persona/877784eec7f1d2dc66b275ed92f7421f.avif',
  '/images/vip/persona/1365a285b7e01b9a350cdff9edc3695a.avif',
  '/images/vip/persona/5277451eed87b5869580f9152cebf6e6.avif',
  '/images/vip/persona/10918c9930f670b8d97cc32dac0c3b0c.avif',
  '/images/vip/persona/402cbfdd31003c93712471e5fb6a62b0.avif',
  '/images/vip/persona/e9579b4421ad2442e109899750b0dd8c.avif',
  '/images/vip/persona/4d563071579f6efc635cfcc5c2e79319.avif',
  '/images/vip/persona/1aa75c97aab73abb0ba6143367c9428d.avif',
  '/images/vip/persona/03b7c64bb0af9471a292114afafff558.avif',
  '/images/vip/persona/8e318368d138b1b4db6d9722ef715530.avif',
  '/images/vip/persona/afe3bd96865503f3263f8c836e61417a.avif',
  '/images/vip/persona/b75532ad73a456efba091ee90e037009.avif',
  '/images/vip/persona/16f1709532234d9d41b9324f4843cc5b.avif',
  '/images/vip/persona/2167f4948bd7d9a4f88d1b3edd576c2a.avif',
  '/images/vip/persona/eaa2cd664d77f13418833e5b538d9e55.avif',
  '/images/vip/persona/f180eeaccf63f251e1f95c186a8a3432.avif',
  '/images/vip/persona/3cbc732047c451d551c2d408039454a9.avif',
  '/images/vip/persona/e87113e3d15865f8f78bef884ba02e7b.avif',
  '/images/vip/persona/4e4005ed64e9edbb2ec75eff354b533e.avif',
  '/images/vip/persona/46a6399784ad730e33947d0e2da6ab0f.avif',
  '/images/vip/persona/7bff622c19887b2f0cf3d8a416383d86.avif',
  '/images/vip/persona/bc277ac83cf20e14272992f98285f570.avif',
  '/images/vip/persona/7c93d87865cfa811dd1a4a9c5e59b415.avif',
  '/images/vip/persona/5f7b3ff1fa39e8471ad09154c019ed71.avif',
  '/images/vip/persona/dfcdd0140970bf5fe8cc7d149784a46a.avif',
  '/images/vip/persona/416bd67d9a8f5f07f7651024c39136bf.avif',
];

// 生成默认昵称
const generateDefaultNickname = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'kingph';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export default function ProfileEditPage() {
  const router = useRouter();
  const locale = useLocale();
  const { user, isLoggedIn } = useAuth();
  const { colorMode } = useTheme();
  const [mounted, setMounted] = useState(false);
  
  const [selectedAvatar, setSelectedAvatar] = useState(avatarList[0]);
  const [nickname, setNickname] = useState('');
  const [isEditingNickname, setIsEditingNickname] = useState(false);
  const [tempNickname, setTempNickname] = useState('');

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    if (user) {
      setSelectedAvatar(user.avatar || avatarList[0]);
      setNickname(user.nickname || generateDefaultNickname());
      setTempNickname(user.nickname || generateDefaultNickname());
    }
  }, [user]);

  if (!mounted) {
    return null;
  }

  if (!isLoggedIn) {
    router.push(`/${locale}/auth?mode=otp`);
    return null;
  }

  const handleSave = async () => {
    // 这里应该调用API保存用户信息
    console.log('Saving profile:', { avatar: selectedAvatar, nickname });
    
    try {
      // 使用新的 Auth 系统保存用户信息
      // 在实际应用中，这里应该调用 API 更新用户资料
      
      // 模拟保存成功
      console.log('✅ Profile saved successfully');
      router.back();
    } catch (error) {
      console.error('❌ Failed to save profile:', error);
      // 这里可以显示错误提示
    }
  };

  const handleNicknameEdit = () => {
    setIsEditingNickname(true);
    setTempNickname(nickname);
  };

  const handleNicknameSave = () => {
    setNickname(tempNickname);
    setIsEditingNickname(false);
  };

  const handleNicknameCancel = () => {
    setTempNickname(nickname);
    setIsEditingNickname(false);
  };

  return (
    <div className={clsx("fixed inset-0 z-50 flex flex-col transition-colors duration-200", colorMode === "dark" ? "bg-gray-900" : "bg-white")}>
      {/* 顶部导航 */}
      <div className={clsx("flex items-center justify-between p-4 border-b transition-colors", colorMode === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200")}>
        <button onClick={() => router.back()} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
          <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
        <h1 className="text-lg font-bold text-gray-900 dark:text-white">Edit Profile</h1>
        <button 
          onClick={handleSave}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors"
        >
          Save
        </button>
      </div>

      <div className="flex-1 p-4 space-y-6 overflow-y-auto">
        {/* 当前头像预览 */}
        <div className="text-center space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Current Avatar</h2>
          <div className="flex justify-center">
            <div className="relative">
              <Image 
                src={selectedAvatar} 
                alt="Selected Avatar" 
                width={120} 
                height={120} 
                className="rounded-full border-4 border-purple-200 dark:border-purple-800"
              />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <Check className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* 昵称编辑 */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Nickname</h2>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
            {isEditingNickname ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={tempNickname}
                  onChange={(e) => setTempNickname(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Enter nickname"
                  maxLength={20}
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleNicknameSave}
                    className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleNicknameCancel}
                    className="flex-1 px-4 py-2 bg-gray-500 text-white rounded-lg font-medium hover:bg-gray-600 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <span className="text-lg font-medium text-gray-900 dark:text-white">{nickname}</span>
                <button
                  onClick={handleNicknameEdit}
                  className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  <Edit3 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 头像选择 */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Choose Avatar</h2>
          <div className="grid grid-cols-4 gap-3">
            {avatarList.map((avatar, index) => (
              <button
                key={index}
                onClick={() => setSelectedAvatar(avatar)}
                className={clsx(
                  "relative p-2 rounded-xl transition-all hover:scale-105",
                  selectedAvatar === avatar 
                    ? "bg-purple-100 dark:bg-purple-900 border-2 border-purple-500" 
                    : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"
                )}
              >
                <Image 
                  src={avatar} 
                  alt={`Avatar ${index + 1}`} 
                  width={60} 
                  height={60} 
                  className="rounded-full w-full h-auto"
                />
                {selectedAvatar === avatar && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
} 