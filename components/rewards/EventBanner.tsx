'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import dayjs from 'dayjs';

interface EventBannerProps {
  title: string;
  endsAt: string;
}

export default function EventBanner({ title, endsAt }: EventBannerProps) {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const updateTimer = () => {
      const now = dayjs();
      const end = dayjs(endsAt);
      const diff = end.diff(now, 'second');

      if (diff <= 0) {
        setTimeLeft('Event Ended');
        return;
      }

      const days = Math.floor(diff / 86400);
      const hours = Math.floor((diff % 86400) / 3600);
      const minutes = Math.floor((diff % 3600) / 60);
      const seconds = diff % 60;

      if (days > 0) {
        setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
      } else if (hours > 0) {
        setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
      } else {
        setTimeLeft(`${minutes}m ${seconds}s`);
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [endsAt]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl"
      style={{
        background: 'linear-gradient(135deg, #7B4DFF 0%, #F04495 100%)',
        boxShadow: '0 0 30px rgba(123, 77, 255, 0.3)'
      }}
    >
      {/* 背景动画效果 */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'linear-gradient(135deg, #7B4DFF 0%, #F04495 100%)',
            'linear-gradient(135deg, #F04495 0%, #7B4DFF 100%)',
            'linear-gradient(135deg, #7B4DFF 0%, #F04495 100%)',
          ]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatType: 'loop'
        }}
      />

      {/* 装饰性光效 */}
      <div className="absolute inset-0 opacity-30">
        <motion.div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            background: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.2) 0%, transparent 50%)'
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: 'loop'
          }}
        />
      </div>

      <div className="relative p-6">
        <div className="flex items-center justify-between">
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl font-bold text-white mb-2"
            >
              🎉 {title}
            </motion.h3>
            
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="text-white/80 text-sm"
            >
              Complete event missions for exclusive rewards
            </motion.p>
          </div>

          {/* 倒计时显示 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="text-right"
          >
            <div className="text-xs text-white/60 mb-1">TIME LEFT</div>
            <motion.div
              className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2"
              animate={{
                boxShadow: [
                  '0 0 10px rgba(255,255,255,0.2)',
                  '0 0 20px rgba(255,255,255,0.4)',
                  '0 0 10px rgba(255,255,255,0.2)'
                ]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: 'loop'
              }}
            >
              <div className="text-white font-mono text-sm font-bold">
                {timeLeft}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* 底部装饰线 */}
        <motion.div
          className="absolute bottom-0 left-0 h-2.5 bg-gradient-to-r from-white/50 via-white/80 to-white/50"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ delay: 0.5, duration: 1, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}