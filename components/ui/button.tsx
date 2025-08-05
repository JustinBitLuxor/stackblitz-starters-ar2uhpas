// ✅ components/ui/button.tsx
'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import * as React from 'react';
import { useThemeStore } from '@/lib/themeStore';
import { getThemeBgStyle, getThemeGradientStyle } from '@/utils/themeColors';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 disabled:pointer-events-none',
  {
    variants: {
      variant: {
        default: 'text-white',
        secondary: 'bg-gray-100 text-gray-800 hover:bg-gray-200',
        outline: 'border border-gray-300 text-gray-800 hover:bg-gray-100',
        ghost: 'bg-transparent hover:bg-gray-100 text-gray-800',
      },
      size: {
        sm: 'h-8 px-3 text-sm',
        md: 'h-10 px-4 text-sm',
        lg: 'h-11 px-6 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, variant, size, loading = false, ...props }, ref) => {
    const { theme } = useThemeStore();
    
    const getButtonClasses = () => {
      const baseClasses = buttonVariants({ variant, size });
      return baseClasses;
    };
    
    const getButtonStyle = () => {
      if (variant === 'default') {
        return getThemeGradientStyle(theme);
      }
      return undefined;
    };
    
    return (
      <button
        className={cn(getButtonClasses(), className)}
        style={getButtonStyle()}
        ref={ref}
        disabled={loading || props.disabled}
        {...props}
      >
        {loading ? (
          <span className="w-4 h-4 mr-2 animate-spin rounded-full border-2 border-white " />
        ) : null}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
