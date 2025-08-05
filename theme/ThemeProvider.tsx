'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { themes, ThemeName } from './themeConfig';

interface ThemeContextType {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  colorMode: 'light' | 'dark';
  toggleColorMode: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'orange',
  setTheme: () => {},
  colorMode: 'light',
  toggleColorMode: () => {},
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<ThemeName>('orange');
  const [colorMode, setColorMode] = useState<'light' | 'dark'>('light');

  // 应用主题变量到 CSS
  useEffect(() => {
    const root = document.documentElement;
    const themeVars = themes[theme];
    
    Object.entries(themeVars).forEach(([key, value]) => {
      if (key === '--theme-primary' && colorMode === 'dark') {
        // 夜间模式使用深色主题色
        root.style.setProperty(key, themes[theme]['--theme-dark-primary']);
      } else {
        root.style.setProperty(key, value);
      }
    });

    // 设置夜间模式类
    if (colorMode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme, colorMode]);

  const toggleColorMode = () => {
    setColorMode(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, colorMode, toggleColorMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}; 