'use client';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FlyCoin {
  id: string;
  from: DOMRect;
  to: DOMRect;
  size: number;
  hue: number;
}

interface CoinFlyOverlayProps {
  coins: FlyCoin[];
  onDone: (id: string) => void;
}

export default function CoinFlyOverlay({ coins, onDone }: CoinFlyOverlayProps) {
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <AnimatePresence>
        {coins.map((coin) => {
          const deltaX = coin.to.left - coin.from.left;
          const deltaY = coin.to.top - coin.from.top;
          
          // 创建弧形路径的控制点
          const midX = deltaX * 0.5;
          const midY = deltaY * 0.5 - 100; // 向上弯曲
          
          return (
            <motion.div
              key={coin.id}
              className="absolute"
              style={{
                left: coin.from.left + coin.from.width / 2,
                top: coin.from.top + coin.from.height / 2,
                width: coin.size,
                height: coin.size,
              }}
              initial={{ 
                x: 0, 
                y: 0, 
                scale: 1, 
                rotate: 0,
                opacity: 1 
              }}
              animate={{ 
                x: [0, midX, deltaX],
                y: [0, midY, deltaY],
                scale: [1, 1.2, 0.8],
                rotate: [0, 180, 360],
                opacity: [1, 1, 0]
              }}
              transition={{
                duration: 1.2,
                ease: [0.4, 0, 0.2, 1],
                times: [0, 0.5, 1]
              }}
              onAnimationComplete={() => onDone(coin.id)}
            >
              {/* 金币主体 */}
              <div
                className="w-full h-full rounded-full shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]"
                style={{
                  background: `linear-gradient(45deg, 
                    hsl(${coin.hue}, 85%, 60%), 
                    hsl(${coin.hue + 20}, 90%, 70%)
                  )`,
                  boxShadow: `
                    0 0 10px hsl(${coin.hue}, 85%, 60%, 0.6),
                    inset 0 2px 4px rgba(255,255,255,0.3),
                    inset 0 -2px 4px rgba(0,0,0,0.2)
                  `
                }}
              >
                {/* 内部高光 */}
                <div className="w-full h-full rounded-full relative overflow-hidden">
                  <div 
                    className="absolute inset-1 rounded-full"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, 
                        rgba(255,255,255,0.4) 0%, 
                        rgba(255,255,255,0.1) 50%, 
                        transparent 100%
                      )`
                    }}
                  />
                  {/* ₱ 符号 */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span 
                      className="text-white font-bold text-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]"
                      style={{ 
                        fontSize: coin.size * 0.4,
                        textShadow: '0 1px 2px rgba(0,0,0,0.5)'
                      }}
                    >
                      ₱
                    </span>
                  </div>
                </div>
              </div>
              
              {/* 拖尾光效 */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  background: `radial-gradient(circle, 
                    hsl(${coin.hue}, 85%, 60%, 0.3) 0%, 
                    transparent 70%
                  )`,
                }}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.6, 0.2, 0]
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  repeatType: 'loop'
                }}
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}