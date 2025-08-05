// ✅ components/ui/progress.tsx
import * as React from 'react';
import { cn } from '@/lib/utils';
import { useThemeStore } from '@/lib/themeStore';
import { getThemeGradientStyle } from '@/utils/themeColors';

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(({ className, value, max = 100, ...props }, ref) => {
  const { theme } = useThemeStore();
  
  return (
    <div ref={ref} className={cn('relative h-2 w-full overflow-hidden rounded-full bg-gray-200', className)} {...props}>
      <div
        className="h-full transition-all"
        style={{ 
          ...getThemeGradientStyle(theme),
          width: `${Math.min(100, (value / max) * 100)}%` 
        }}
      />
    </div>
  );
});
Progress.displayName = 'Progress';

export { Progress };