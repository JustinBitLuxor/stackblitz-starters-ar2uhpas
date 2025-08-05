import { Theme } from '@/contexts/ThemeContext';

// Theme color configurations
const themeColors = {
  light: {
    primary: '#8B5CF6', // purple-500
    secondary: '#6366F1', // indigo-500
    accent: '#EC4899', // pink-500
    background: '#FFFFFF',
    surface: '#F9FAFB',
    text: '#1F2937',
    textSecondary: '#6B7280',
    border: '#E5E7EB',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
  },
  dark: {
    primary: '#A78BFA', // purple-400
    secondary: '#818CF8', // indigo-400
    accent: '#F472B6', // pink-400
    background: '#111827',
    surface: '#1F2937',
    text: '#F9FAFB',
    textSecondary: '#D1D5DB',
    border: '#374151',
    success: '#34D399',
    warning: '#FBBF24',
    error: '#F87171',
  },
  purple: {
    // 纯色
    primary: '#8B5CF6', // purple-500
    secondary: '#6366F1', // indigo-500
    accent: '#EC4899', // pink-500
    // 融合色
    primaryBlend: '#A78BFA', // purple-400
    secondaryBlend: '#818CF8', // indigo-400
    accentBlend: '#F472B6', // pink-400
    // 渐变色
    gradientStart: '#8B5CF6', // purple-500
    gradientEnd: '#6366F1', // indigo-500
    gradientAccent: '#EC4899', // pink-500
    // 其他
    background: '#FFFFFF',
    surface: '#F9FAFB',
    text: '#1F2937',
    textSecondary: '#6B7280',
    border: '#E5E7EB',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
  },
  green: {
    // 纯色
    primary: '#10B981', // green-500
    secondary: '#059669', // green-600
    accent: '#34D399', // green-400
    // 融合色
    primaryBlend: '#34D399', // green-400
    secondaryBlend: '#10B981', // green-500
    accentBlend: '#6EE7B7', // green-300
    // 渐变色
    gradientStart: '#10B981', // green-500
    gradientEnd: '#059669', // green-600
    gradientAccent: '#34D399', // green-400
    // 其他
    background: '#FFFFFF',
    surface: '#F9FAFB',
    text: '#1F2937',
    textSecondary: '#6B7280',
    border: '#E5E7EB',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
  },
  orange: {
    // 纯色
    primary: '#FF7E3E', // 最新橙色方案
    secondary: '#FF9F68', // 最新橙色方案
    accent: '#FF5C00', // 最新橙色方案
    // 融合色
    primaryBlend: '#FF9F68', // 最新橙色方案
    secondaryBlend: '#FF7E3E', // 最新橙色方案
    accentBlend: '#FF944D', // 最新橙色方案
    // 渐变色
    gradientStart: '#FF7E3E', // 最新橙色方案
    gradientEnd: '#FF5C00', // 最新橙色方案
    gradientAccent: '#FF9F68', // 最新橙色方案
    // 其他
    background: '#FFFFFF',
    surface: '#F9FAFB',
    text: '#1F2937',
    textSecondary: '#6B7280',
    border: '#E5E7EB',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
  },
  red: {
    // 纯色
    primary: '#EF4444', // red-500
    secondary: '#DC2626', // red-600
    accent: '#F87171', // red-400
    // 融合色
    primaryBlend: '#F87171', // red-400
    secondaryBlend: '#EF4444', // red-500
    accentBlend: '#FCA5A5', // red-300
    // 渐变色
    gradientStart: '#EF4444', // red-500
    gradientEnd: '#DC2626', // red-600
    gradientAccent: '#F87171', // red-400
    // 其他
    background: '#FFFFFF',
    surface: '#F9FAFB',
    text: '#1F2937',
    textSecondary: '#6B7280',
    border: '#E5E7EB',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
  },
};

// Get theme style object for inline styles
export function getThemeStyle(theme: Theme): React.CSSProperties {
  const colors = getThemeColors(theme);
  return {
    color: colors.text,
    backgroundColor: colors.background,
  };
}

// Get theme gradient style
export function getThemeGradientStyle(theme: Theme): React.CSSProperties {
  const colors = getThemeColors(theme);
  return {
    background: `linear-gradient(135deg, ${colors.gradientStart || colors.primary} 0%, ${colors.gradientEnd || colors.secondary} 100%)`,
  };
}

// Get theme blend style (融合色)
export function getThemeBlendStyle(theme: Theme, type: 'primary' | 'secondary' | 'accent' = 'primary'): React.CSSProperties {
  const colors = getThemeColors(theme);
  let blendColor;
  
  switch (type) {
    case 'primary':
      blendColor = colors.primaryBlend || colors.primary;
      break;
    case 'secondary':
      blendColor = colors.secondaryBlend || colors.secondary;
      break;
    case 'accent':
      blendColor = colors.accentBlend || colors.accent;
      break;
    default:
      blendColor = colors.primaryBlend || colors.primary;
  }
  
  return {
    backgroundColor: blendColor,
  };
}

// Get theme solid style (纯色)
export function getThemeSolidStyle(theme: Theme, type: 'primary' | 'secondary' | 'accent' = 'primary'): React.CSSProperties {
  const colors = getThemeColors(theme);
  let solidColor;
  
  switch (type) {
    case 'primary':
      solidColor = colors.primary;
      break;
    case 'secondary':
      solidColor = colors.secondary;
      break;
    case 'accent':
      solidColor = colors.accent;
      break;
    default:
      solidColor = colors.primary;
  }
  
  return {
    backgroundColor: solidColor,
  };
}

// Get theme background style
export function getThemeBgStyle(theme: Theme, type: 'bg' | 'primary' | 'secondary' | 'surface' = 'bg'): React.CSSProperties {
  const colors = getThemeColors(theme);
  
  switch (type) {
    case 'primary':
      return { backgroundColor: colors.primary };
    case 'secondary':
      return { backgroundColor: colors.secondary };
    case 'surface':
      return { backgroundColor: colors.surface };
    default:
      return { backgroundColor: colors.background };
  }
}

// Helper function to get theme colors
function getThemeColors(theme: Theme) {
  switch (theme) {
    case 'dark':
      return themeColors.dark;
    case 'purple':
      return themeColors.purple;
    case 'green':
      return themeColors.green;
    case 'orange':
      return themeColors.orange;
    case 'red':
      return themeColors.red;
    default:
      return themeColors.light;
  }
}

// Get theme text color
export function getThemeTextColor(theme: Theme, type: 'primary' | 'secondary' | 'muted' = 'primary'): string {
  const colors = getThemeColors(theme);
  
  switch (type) {
    case 'secondary':
      return colors.textSecondary;
    case 'muted':
      return theme === 'dark' ? '#9CA3AF' : '#6B7280';
    default:
      return colors.text;
  }
}

// Get theme border color
export function getThemeBorderColor(theme: Theme): string {
  const colors = getThemeColors(theme);
  return colors.border;
}

// Get theme status colors
export function getThemeStatusColor(theme: Theme, status: 'success' | 'warning' | 'error'): string {
  const colors = getThemeColors(theme);
  return colors[status];
}

// Get theme primary color
export function getThemePrimaryColor(theme: Theme): string {
  const colors = getThemeColors(theme);
  return colors.primary;
} 