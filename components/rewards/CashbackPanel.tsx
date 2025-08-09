'use client';
import React from 'react';
import { motion } from 'framer-motion';
import type { CashbackMeta } from '@/types/rewards';
import { useTranslations } from 'next-intl';

export default function CashbackPanel({ meta }: { meta: CashbackMeta }) {
  const t = useTranslations();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="card p-4"
    >
      {/* Header - 增强金色质感 */}
      <div className="flex items-center gap-3 mb-5">
        <div 
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #FFB300, #FF8A00)',
            boxShadow: '0 0 16px rgba(255,179,0,.4), 0 4px 12px rgba(255,138,0,.3), inset 0 1px 0 rgba(255,255,255,.2)',
            border: '1px solid rgba(255,255,255,.15)'
          }}
        >
          <span className="text-white text-base font-bold">💰</span>
        </div>
        <h3 className="text-lg font-bold text-white" style={{ fontWeight: 700 }}>
          {t('rewards.cashback', { default: 'Cashback Rewards' })}
        </h3>
      </div>

      {/* Daily & Weekly Stats - 增强对比 */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div 
          className="p-3 rounded-xl text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,.08), rgba(255,255,255,.04))',
            border: '1px solid rgba(255,255,255,.1)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,.1)'
          }}
        >
          <div className="text-xs text-zinc-400 font-medium mb-1">
            {t('rewards.today', { default: 'TODAY' })}
          </div>
          <motion.div 
            className="text-lg font-extrabold text-[#FFB300]" 
            style={{ 
              textShadow: '0 0 12px rgba(255,179,0,.6), 0 0 24px rgba(255,179,0,.3)',
              fontWeight: 800
            }}
            whileHover={{ scale: 1.1 }}
          >
            ₱{meta.dailyAmount.toLocaleString()}
          </motion.div>
        </div>
        
        <div 
          className="p-3 rounded-xl text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,.08), rgba(255,255,255,.04))',
            border: '1px solid rgba(255,255,255,.1)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,.1)'
          }}
        >
          <div className="text-xs text-zinc-400 font-medium mb-1">
            {t('rewards.thisWeek', { default: 'THIS WEEK' })}
          </div>
          <motion.div 
            className="text-lg font-extrabold text-[#FFB300]" 
            style={{ 
              textShadow: '0 0 12px rgba(255,179,0,.6), 0 0 24px rgba(255,179,0,.3)',
              fontWeight: 800
            }}
            whileHover={{ scale: 1.1 }}
          >
            ₱{meta.weeklyAmount.toLocaleString()}
          </motion.div>
        </div>
      </div>

      {/* Cashback Rates Grid - 精致小卡 */}
      <div className="grid grid-cols-2 gap-3 text-xs">
        {meta.rates.map((rate, index) => (
          <motion.div 
            key={rate.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="rounded-xl p-3 text-center transition-all duration-200"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,.06), rgba(255,255,255,.03))',
              border: '1px solid rgba(255,255,255,.12)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,.08), 0 4px 8px rgba(0,0,0,.1)'
            }}
            whileHover={{ 
              scale: 1.05, 
              y: -2,
              transition: { duration: 0.2 }
            }}
          >
            <div className="font-semibold text-zinc-300 mb-2 text-[11px] uppercase tracking-wider">
              {rate.label}
            </div>
            <div 
              className="text-base font-extrabold text-[#7B4DFF]" 
              style={{ 
                textShadow: '0 0 8px rgba(123,77,255,.5), 0 0 16px rgba(123,77,255,.2)',
                fontWeight: 800
              }}
            >
              {rate.rate}%
            </div>
          </motion.div>
        ))}
      </div>

      {/* Info Text - 增强可见性 */}
      <div className="mt-4 pt-3 border-t border-white/10">
        <p className="text-xs text-zinc-400 text-center font-medium">
          {t('rewards.cashbackInfo', { default: 'Cashback calculated based on your VIP level' })}
        </p>
      </div>
    </motion.div>
  );
}

