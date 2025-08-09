'use client';
import React from 'react';
import { motion } from 'framer-motion';

interface SkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
}

function Skeleton({ className = '', width, height }: SkeletonProps) {
  return (
    <motion.div
      className={`bg-white/10 rounded animate-pulse ${className}`}
      style={{ width, height }}
      animate={{
        opacity: [0.5, 0.8, 0.5]
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        repeatType: 'loop'
      }}
    />
  );
}

function SkeletonCard() {
  return (
    <div className="card p-4">
      <div className="flex items-center gap-3">
        {/* 图标占位 */}
        <Skeleton className="w-12 h-12 rounded-xl" />
        
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              {/* 标题占位 */}
              <Skeleton className="h-4 mb-2" width="70%" />
              {/* 进度文字占位 */}
              <Skeleton className="h-3" width="40%" />
            </div>
            
            {/* 奖励信息占位 */}
            <div className="text-right">
              <Skeleton className="h-3 mb-1" width="60px" />
              <Skeleton className="h-2" width="40px" />
            </div>
          </div>
          
          {/* 进度条占位 */}
          <div className="mt-3">
            <Skeleton className="h-2.5 rounded-full" />
          </div>
        </div>
      </div>
      
      {/* 按钮占位 */}
      <div className="mt-4 flex justify-end">
        <Skeleton className="h-8 rounded-full" width="80px" />
      </div>
    </div>
  );
}

export function SkeletonList({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }, (_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          <SkeletonCard />
        </motion.div>
      ))}
    </div>
  );
}

export default Skeleton;