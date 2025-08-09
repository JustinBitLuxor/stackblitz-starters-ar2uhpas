'use client';

import { useTheme } from '@/theme/ThemeProvider';
import { useRouter } from 'next/navigation';
import { X, Check } from 'lucide-react';
import { useEffect } from 'react';

const themes = [
  { name: 'Purple', value: 'purple', color: 'bg-purple-500', gradient: 'from-purple-500 to-purple-600' },
  { name: 'Green', value: 'green', color: 'bg-green-500', gradient: 'from-green-500 to-green-600' },
  { name: 'Orange', value: 'orange', color: 'bg-orange-500', gradient: 'from-orange-500 to-orange-600' },
  { name: 'Red', value: 'red', color: 'bg-red-500', gradient: 'from-red-500 to-red-600' },
  { name: 'Blue', value: 'blue', color: 'bg-blue-500', gradient: 'from-blue-500 to-blue-600' },
  { name: 'Pink', value: 'pink', color: 'bg-pink-500', gradient: 'from-pink-500 to-pink-600' },
];

export default function ThemeSelectorPage() {
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  // 阻止背景滚动
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleClose = () => {
    router.back();
  };

  const handleThemeSelect = (themeValue: string) => {
    setTheme(themeValue as any);
    // 可以添加一个短暂的延迟让用户看到选择效果
    setTimeout(() => {
      router.back();
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end">
      {/* 背景遮罩 */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      {/* 底部弹窗 */}
      <div className="relative w-full bg-white dark:bg-gray-900 rounded-t-3xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl animate-slideUp">
        {/* 顶部拖拽指示器 */}
        <div className="flex justify-center pt-4 pb-2">
          <div className="w-12 h-2.5 bg-gray-300 dark:bg-gray-600 rounded-full" />
        </div>
        
        {/* 标题栏 */}
        <div className="flex items-center justify-between px-6 pb-4">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Select Theme Color</h1>
          <button 
            onClick={handleClose}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        
        {/* 主题色网格 */}
        <div className="px-6 pb-6">
          <div className="grid grid-cols-3 gap-3">
            {themes.map((t) => {
              const isSelected = theme === t.value;
              return (
                <button
                  key={t.value}
                  className={`relative rounded-xl p-4 flex flex-col items-center justify-center shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition-all duration-200 hover:scale-105 ${
                    isSelected 
                      ? 'ring-2 ring-offset-2 ring-white dark:ring-gray-800 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]' 
                      : 'hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]'
                  }`}
                  onClick={() => handleThemeSelect(t.value)}
                >
                  {/* 渐变背景 */}
                  <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${t.gradient}`} />
                  
                  {/* 选中指示器 */}
                  {isSelected && (
                    <div className="absolute top-2 right-2 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm">
                      <Check className="w-3 h-3 text-gray-900" />
                    </div>
                  )}
                  
                  {/* 内容 */}
                  <div className="relative z-10 text-center">
                    <div className={`w-8 h-8 rounded-full ${t.color} mb-2 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-inner`} />
                    <span className="font-medium text-white text-xs">{t.name}</span>
                  </div>
                </button>
              );
            })}
          </div>
          
          {/* 底部说明 */}
          <div className="mt-4 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Choose your preferred theme color
            </p>
          </div>
        </div>
        
        {/* 安全区域适配 */}
        <div className="h-6" />
      </div>
    </div>
  );
}
