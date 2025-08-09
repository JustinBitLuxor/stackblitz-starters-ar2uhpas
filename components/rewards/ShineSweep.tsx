'use client';
import React from 'react';
import { motion } from 'framer-motion';

interface ShineSweepProps {
  tick: number;
  doubleSweep?: boolean;
}

export default function ShineSweep({ tick, doubleSweep = false }: ShineSweepProps) {
  if (!doubleSweep) return null;

  return (
    <motion.div
      key={tick}
      className="absolute inset-0 pointer-events-none overflow-hidden rounded"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* 第一道扫光 */}
      <motion.div
        className="absolute inset-y-0 w-8 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        initial={{ x: '-100%' }}
        animate={{ x: '400%' }}
        transition={{
          duration: 1,
          ease: [0.4, 0, 0.2, 1],
          delay: 0.2
        }}
      />
      
      {/* 第二道扫光 */}
      <motion.div
        className="absolute inset-y-0 w-6 bg-gradient-to-r from-transparent via-yellow-300/40 to-transparent"
        initial={{ x: '-100%' }}
        animate={{ x: '400%' }}
        transition={{
          duration: 0.8,
          ease: [0.4, 0, 0.2, 1],
          delay: 1.2
        }}
      />
    </motion.div>
  );
}