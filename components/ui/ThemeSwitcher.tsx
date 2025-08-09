"use client";
import React, { useState } from 'react';
import { useThemeStore, themeColors, type Theme, type ColorMode } from '@/lib/themeStore';
import { Sun, Moon, Palette } from 'lucide-react';

export default function ThemeSwitcher() {
  const { theme, colorMode, setTheme, toggleColorMode } = useThemeStore();
  const [isOpen, setIsOpen] = useState(false);

  const themes: { name: string; value: Theme; icon: string }[] = [
    { name: 'Purple', value: 'purple', icon: '🟣' },
    { name: 'Green', value: 'green', icon: '🟢' },
    { name: 'Orange', value: 'orange', icon: '🟠' },
    { name: 'Red', value: 'red', icon: '🔴' },
  ];

  return (
    <div className="relative">
      {/* 主按钮 - 保持原有样式 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/80 hover:bg-white border border-gray-200 hover:border-gray-300 transition-all duration-200 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm"
      >
        <Palette className="w-4 h-4 text-gray-600" />
        <span className="text-sm font-medium text-gray-700">Theme</span>
        <div 
          className="w-4 h-4 rounded-full border-2 border-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm"
          style={{ backgroundColor: themeColors[theme][colorMode].primary }}
        />
      </button>

      {/* 下拉菜单 */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl border border-gray-200 p-4 z-50">
          {/* 日夜间模式切换 */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Mode</span>
              <button
                onClick={toggleColorMode}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                {colorMode === 'light' ? (
                  <>
                    <Sun className="w-4 h-4" />
                    <span className="text-xs">Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4" />
                    <span className="text-xs">Dark</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 主题色选择 */}
          <div>
            <span className="text-sm font-medium text-gray-700 mb-3 block">Colors</span>
            <div className="grid grid-cols-2 gap-2">
              {themes.map((themeOption) => (
                <button
                  key={themeOption.value}
                  onClick={() => {
                    setTheme(themeOption.value);
                    setIsOpen(false);
                  }}
                  className={`flex items-center gap-2 p-2 rounded-lg transition-all duration-200 ${
                    theme === themeOption.value
                      ? 'bg-gray-100 ring-2 ring-offset-2'
                      : 'hover:bg-gray-50'
                  }`}
                  style={{
                    '--tw-ring-color': themeColors[themeOption.value][colorMode].primary
                  } as React.CSSProperties}
                >
                  <span className="text-lg">{themeOption.icon}</span>
                  <span className="text-sm font-medium text-gray-700">
                    {themeOption.name}
                  </span>
                  {theme === themeOption.value && (
                    <div className="ml-auto w-2 h-2 rounded-full" style={{ backgroundColor: themeColors[themeOption.value][colorMode].primary }} />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* 预览区域 */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <span className="text-xs text-gray-500 mb-2 block">Preview</span>
            <div className="flex items-center gap-2">
              <div 
                className="w-8 h-8 rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm"
                style={{ background: `linear-gradient(135deg, ${themeColors[theme][colorMode].primary} 0%, ${themeColors[theme][colorMode].secondary} 100%)` }}
              />
              <div className="flex-1">
                <div className="h-2 bg-gray-200 rounded mb-1" />
                <div className="h-2 bg-gray-200 rounded w-2/3" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 背景遮罩 */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
} 