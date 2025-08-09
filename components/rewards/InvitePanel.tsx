'use client';
import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslations } from 'next-intl';

export default function InvitePanel() {
  const t = useTranslations();
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);
  
  const referralCode = 'KING2024';
  const referralLink = `https://king.vip/ref/${referralCode}`;
  
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const pulseAnim = reduce ? {} : {
    animate: { scale: [1, 1.02, 1] },
    transition: { duration: 2, repeat: Infinity, repeatType: 'loop', ease: 'easeInOut' }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="card p-4"
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#7B4DFF] to-[#F04495] flex items-center justify-center">
          <span className="text-white text-sm font-bold">👥</span>
        </div>
        <h3 className="text-base font-semibold text-white">
          {t('rewards.referTitle', { default: 'Invite Friends' })}
        </h3>
      </div>

      {/* Description */}
      <p className="text-sm text-zinc-400 mb-4">
        {t('rewards.referDesc', { default: 'Earn ₱500 for each friend who joins and makes their first deposit!' })}
      </p>

      {/* Referral Code Display */}
      <div className="bg-white/5 rounded-lg p-3 mb-4 border border-white/10">
        <div className="text-xs text-zinc-400 mb-1">
          {t('rewards.yourCode', { default: 'Your Referral Code' })}
        </div>
        <div className="font-mono text-white font-bold tracking-wider">
          {referralCode}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <motion.button 
          whileHover={{ scale: 1.02 }} 
          whileTap={{ scale: 0.98 }} 
          {...pulseAnim}
          className="flex-1 btn-cta rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
        >
          {t('rewards.inviteNow', { default: 'Invite Now' })}
        </motion.button>
        
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleCopyLink}
          className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-medium transition-all duration-200 border border-white/10"
        >
          {copied ? (
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {t('common.copied', { default: 'Copied!' })}
            </span>
          ) : (
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              {t('rewards.copyLink', { default: 'Copy' })}
            </span>
          )}
        </motion.button>
      </div>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-2 gap-3 text-center">
        <div className="bg-white/5 rounded-lg p-2 border border-white/10">
          <div className="text-lg font-bold text-[#FFB300]" style={{ textShadow: '0 0 6px rgba(255,179,0,.35)' }}>12</div>
          <div className="text-xs text-zinc-400">{t('rewards.invited', { default: 'Invited' })}</div>
        </div>
        <div className="bg-white/5 rounded-lg p-2 border border-white/10">
          <div className="text-lg font-bold text-[#7B4DFF]" style={{ textShadow: '0 0 6px rgba(123,77,255,.35)' }}>₱6,000</div>
          <div className="text-xs text-zinc-400">{t('rewards.earned', { default: 'Earned' })}</div>
        </div>
      </div>
    </motion.div>
  );
}

