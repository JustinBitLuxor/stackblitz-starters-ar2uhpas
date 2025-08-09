'use client';
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRewardsStore } from '@/stores/rewardsStore';

interface ToastItem {
  id: string;
  text: string;
}

export default function ToastStack() {
  const toasts = useRewardsStore(s => s.toasts);
  const popToast = useRewardsStore(s => s.popToast);

  // 自动清除Toast
  useEffect(() => {
    toasts.forEach((toast) => {
      const timer = setTimeout(() => {
        popToast(toast.id);
      }, 3000);

      return () => clearTimeout(timer);
    });
  }, [toasts, popToast]);

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast, index) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ 
              opacity: 0, 
              x: 100, 
              scale: 0.8 
            }}
            animate={{ 
              opacity: 1, 
              x: 0, 
              scale: 1 
            }}
            exit={{ 
              opacity: 0, 
              x: 100, 
              scale: 0.8,
              transition: { duration: 0.2 }
            }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 30,
              delay: index * 0.05
            }}
            className="relative"
          >
            {/* Toast 主体 */}
            <div className="glass card px-4 py-3 min-w-[200px] max-w-[300px]">
              <div className="flex items-center gap-3">
                {/* 成功图标 */}
                <div className="flex-shrink-0">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.1, type: 'spring', stiffness: 400 }}
                    className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center"
                  >
                    <svg 
                      className="w-3 h-3 text-white" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={3} 
                        d="M5 13l4 4L19 7" 
                      />
                    </svg>
                  </motion.div>
                </div>
                
                {/* Toast 文本 */}
                <div className="flex-1">
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-sm font-semibold text-white"
                  >
                    {toast.text}
                  </motion.p>
                </div>
                
                {/* 关闭按钮 */}
                <button
                  onClick={() => popToast(toast.id)}
                  className="flex-shrink-0 w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <svg 
                    className="w-3 h-3 text-zinc-400" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M6 18L18 6M6 6l12 12" 
                    />
                  </svg>
                </button>
              </div>
            </div>
            
            {/* 进度条 */}
            <motion.div
              className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-green-400 to-green-600 rounded-full"
              initial={{ width: '100%' }}
              animate={{ width: '0%' }}
              transition={{ 
                duration: 3,
                ease: 'linear'
              }}
            />
            
            {/* 发光效果 */}
            <motion.div
              className="absolute inset-0 rounded-2xl"
              style={{
                background: 'radial-gradient(circle at 50% 50%, rgba(34, 197, 94, 0.1) 0%, transparent 70%)',
                filter: 'blur(10px)'
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}