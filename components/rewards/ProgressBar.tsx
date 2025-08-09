'use client';
import React from 'react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number;
  max: number;
  className?: string;
  showPercentage?: boolean;
}

export default function ProgressBar({ 
  value, 
  max, 
  className,
  showPercentage = false 
}: ProgressBarProps) {
  const percentage = Math.max(0, Math.min(100, (value / Math.max(1, max)) * 100));
  const isComplete = percentage >= 100;

  return (
    <div className="space-y-1">
      {/* 进度条主体 */}
      <div className={clsx('progress-track', className)}>
        <motion.div 
          className={clsx(
            'progress-fill',
            isComplete && 'animate-pulse'
          )}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ 
            duration: 0.8, 
            ease: [0.4, 0, 0.2, 1],
            delay: 0.1
          }}
        />
      </div>
      
      {/* 百分比显示 */}
      {showPercentage && (
        <div className="flex justify-between text-xs text-zinc-400">
          <span>{value.toLocaleString()}</span>
          <span>{percentage.toFixed(0)}%</span>
          <span>{max.toLocaleString()}</span>
        </div>
      )}
    </div>
  );
}

