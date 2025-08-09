'use client';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRewardsStore } from '@/stores/rewardsStore';

interface Spark {
  id: string;
  x: number;
  y: number;
}

export default function SparkOverlay() {
  const sparks = useRewardsStore(s => s.sparks);
  const removeSpark = useRewardsStore(s => s.removeSpark);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <AnimatePresence>
        {sparks.map((spark) => (
          <motion.div
            key={spark.id}
            className="absolute"
            style={{
              left: spark.x,
              top: spark.y,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            onAnimationComplete={() => removeSpark(spark.id)}
          >
            {/* 主闪光 */}
            <motion.div
              className="relative"
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 0.8, 1]
              }}
              transition={{
                duration: 0.6,
                ease: 'easeOut'
              }}
            >
              {/* 十字星光 */}
              <div className="absolute inset-0">
                {/* 水平光线 */}
                <motion.div
                  className="absolute top-1/2 left-1/2 h-0.5 bg-gradient-to-r from-transparent via-yellow-300 to-transparent"
                  style={{ width: '60px', marginLeft: '-30px', marginTop: '-1px' }}
                  animate={{
                    scaleX: [0, 1, 0],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 0.4,
                    ease: 'easeOut'
                  }}
                />
                
                {/* 垂直光线 */}
                <motion.div
                  className="absolute top-1/2 left-1/2 w-0.5 bg-gradient-to-b from-transparent via-yellow-300 to-transparent"
                  style={{ height: '60px', marginTop: '-30px', marginLeft: '-1px' }}
                  animate={{
                    scaleY: [0, 1, 0],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 0.4,
                    ease: 'easeOut'
                  }}
                />
                
                {/* 对角线光线 */}
                <motion.div
                  className="absolute top-1/2 left-1/2 h-0.5 bg-gradient-to-r from-transparent via-white to-transparent"
                  style={{ 
                    width: '40px', 
                    marginLeft: '-20px', 
                    marginTop: '-1px',
                    transform: 'rotate(45deg)'
                  }}
                  animate={{
                    scaleX: [0, 1, 0],
                    opacity: [0, 0.8, 0]
                  }}
                  transition={{
                    duration: 0.3,
                    delay: 0.1,
                    ease: 'easeOut'
                  }}
                />
                
                <motion.div
                  className="absolute top-1/2 left-1/2 h-0.5 bg-gradient-to-r from-transparent via-white to-transparent"
                  style={{ 
                    width: '40px', 
                    marginLeft: '-20px', 
                    marginTop: '-1px',
                    transform: 'rotate(-45deg)'
                  }}
                  animate={{
                    scaleX: [0, 1, 0],
                    opacity: [0, 0.8, 0]
                  }}
                  transition={{
                    duration: 0.3,
                    delay: 0.1,
                    ease: 'easeOut'
                  }}
                />
              </div>
              
              {/* 中心光点 */}
              <motion.div
                className="absolute top-1/2 left-1/2 w-3 h-3 bg-yellow-300 rounded-full"
                style={{ marginLeft: '-6px', marginTop: '-6px' }}
                animate={{
                  scale: [0, 1.5, 0],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 0.5,
                  ease: 'easeOut'
                }}
              />
              
              {/* 外层光晕 */}
              <motion.div
                className="absolute top-1/2 left-1/2 w-8 h-8 rounded-full"
                style={{ 
                  marginLeft: '-16px', 
                  marginTop: '-16px',
                  background: 'radial-gradient(circle, rgba(255, 255, 0, 0.3) 0%, transparent 70%)'
                }}
                animate={{
                  scale: [0, 2, 0],
                  opacity: [0, 0.6, 0]
                }}
                transition={{
                  duration: 0.6,
                  ease: 'easeOut'
                }}
              />
            </motion.div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}