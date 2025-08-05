import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'purple' | 'green' | 'orange' | 'red';
export type ColorMode = 'light' | 'dark';

interface ThemeState {
  theme: Theme;
  colorMode: ColorMode;
  setTheme: (theme: Theme) => void;
  setColorMode: (mode: ColorMode) => void;
  toggleColorMode: () => void;
}

// 新的主题色配置（支持日夜间模式）
export const themeColors = {
  purple: {
    light: { primary: '#A259FF', secondary: '#C084FC', accent: '#8438FF' },
    dark: { primary: '#C084FC', secondary: '#A259FF', accent: '#8438FF' }
  },
  green: {
    light: { primary: '#38C976', secondary: '#22E59F', accent: '#1FC281' },
    dark: { primary: '#22E59F', secondary: '#38C976', accent: '#1FC281' }
  },
  orange: {
    light: { primary: '#FF7E3E', secondary: '#FF9F68', accent: '#FF5C00' },
    dark: { primary: '#FF9F68', secondary: '#FF7E3E', accent: '#FF5C00' }
  },
  red: {
    light: { primary: '#FF4D4F', secondary: '#FF7074', accent: '#D9363E' },
    dark: { primary: '#FF7074', secondary: '#FF4D4F', accent: '#D9363E' }
  }
};

// 获取当前主题的渐变样式
export const getThemeGradient = (theme: Theme, colorMode: ColorMode = 'light') => {
  const colors = themeColors[theme][colorMode];
  return `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 50%, ${colors.accent} 100%)`;
};

// 获取主题色值
export const getThemeColor = (theme: Theme, colorMode: ColorMode = 'light', type: 'primary' | 'secondary' | 'accent' = 'primary') => {
  return themeColors[theme][colorMode][type];
};

// 保持向后兼容的函数
export const getThemeGradientStyle = (theme: Theme) => {
  const colors = themeColors[theme].light;
  return { background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 50%, ${colors.accent} 100%)` };
};

export const getThemeBgStyle = (theme: Theme, type: 'primary' | 'secondary' | 'surface' | 'bg' = 'primary') => {
  const colors = themeColors[theme].light;
  switch (type) {
    case 'primary':
      return { backgroundColor: colors.primary };
    case 'secondary':
      return { backgroundColor: colors.secondary };
    case 'surface':
      return { backgroundColor: colors.accent };
    case 'bg':
      return { backgroundColor: colors.primary };
    default:
      return { backgroundColor: colors.primary };
  }
};

export const getThemeTextColor = (theme: Theme) => {
  const colors = themeColors[theme].light;
  return colors.primary;
};

export const getThemePrimaryColor = (theme: Theme) => {
  return themeColors[theme].light.primary;
};

export const getThemeBorderColor = (theme: Theme) => {
  return themeColors[theme].light.primary;
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'purple',
      colorMode: 'light',
      setTheme: (theme) => set({ theme }),
      setColorMode: (colorMode) => set({ colorMode }),
      toggleColorMode: () => set((state) => ({ colorMode: state.colorMode === 'light' ? 'dark' : 'light' })),
    }),
    {
      name: 'theme-storage',
    }
  )
); 