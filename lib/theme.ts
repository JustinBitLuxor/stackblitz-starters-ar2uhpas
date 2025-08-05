import { Theme } from './themeStore';

export const themeColors: Record<Theme, {
  base: string;
  gradient: string;
  text: string;
  ring: string;
  softBg: string;
}> = {
  purple: {
    base: 'bg-purple-600 hover:bg-purple-700',
    gradient: 'from-purple-500 to-purple-600',
    text: 'text-purple-600',
    ring: 'ring-purple-500',
    softBg: 'bg-purple-50',
  },
  orange: {
    base: 'bg-orange-600 hover:bg-orange-700',
    gradient: 'from-orange-500 to-orange-600',
    text: 'text-orange-600',
    ring: 'ring-orange-500',
    softBg: 'bg-orange-50',
  },
  green: {
    base: 'bg-green-600 hover:bg-green-700',
    gradient: 'from-green-500 to-green-600',
    text: 'text-green-600',
    ring: 'ring-green-500',
    softBg: 'bg-green-50',
  },
  red: {
    base: 'bg-red-600 hover:bg-red-700',
    gradient: 'from-red-500 to-red-600',
    text: 'text-red-600',
    ring: 'ring-red-500',
    softBg: 'bg-red-50',
  },
}; 