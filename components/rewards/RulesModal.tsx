'use client';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';

interface RulesModalProps {
  open: boolean;
  onClose: () => void;
}

export default function RulesModal({ open, onClose }: RulesModalProps) {
  const t = useTranslations();
  const router = useRouter();

  const handleNavigation = (path: string) => {
    onClose();
    router.push(path);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-4 z-50 mx-auto my-auto max-h-[85vh] max-w-[420px] overflow-hidden rounded-2xl card modal-spring"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-white/5">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                📋 {t('rewards.rules.title', { default: 'Rewards Rules' })}
              </h2>
              <button
                onClick={onClose}
                className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-all duration-200 hover:scale-110"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-4 overflow-y-auto max-h-[60vh] scrollbar-thin scrollbar-thumb-white/20">
              <div className="space-y-6 text-sm text-zinc-300">
                <section>
                  <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                    🎯 {t('rewards.rules.general.title', { default: 'General Rules' })}
                  </h3>
                  <ul className="space-y-2 list-none">
                    <li className="flex items-start gap-2">
                      <span className="text-green-400 mt-0.5">•</span>
                      <span>{t('rewards.rules.general.rule1', { default: 'Complete daily missions to earn rewards' })}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400 mt-0.5">•</span>
                      <span>{t('rewards.rules.general.rule2', { default: 'Weekly missions reset every Monday' })}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400 mt-0.5">•</span>
                      <span>{t('rewards.rules.general.rule3', { default: 'Event missions are time-limited' })}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400 mt-0.5">•</span>
                      <span>{t('rewards.rules.general.rule4', { default: 'Rewards must be claimed within 7 days' })}</span>
                    </li>
                  </ul>
                </section>

                <section>
                  <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                    💰 {t('rewards.rules.cashback.title', { default: 'Cashback Program' })}
                  </h3>
                  <ul className="space-y-2 list-none">
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-400 mt-0.5">•</span>
                      <span>{t('rewards.rules.cashback.rule1', { default: 'Cashback is calculated based on your VIP level' })}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-400 mt-0.5">•</span>
                      <span>{t('rewards.rules.cashback.rule2', { default: 'Minimum bet amount required for cashback eligibility' })}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-400 mt-0.5">•</span>
                      <span>{t('rewards.rules.cashback.rule3', { default: 'Cashback is credited automatically every 24 hours' })}</span>
                    </li>
                  </ul>
                </section>

                <section>
                  <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                    👥 {t('rewards.rules.referral.title', { default: 'Referral Program' })}
                  </h3>
                  <ul className="space-y-2 list-none">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400 mt-0.5">•</span>
                      <span>{t('rewards.rules.referral.rule1', { default: 'Invite friends using your unique referral code' })}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400 mt-0.5">•</span>
                      <span>{t('rewards.rules.referral.rule2', { default: 'Earn bonus when referred friends make their first deposit' })}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400 mt-0.5">•</span>
                      <span>{t('rewards.rules.referral.rule3', { default: 'No limit on the number of referrals' })}</span>
                    </li>
                  </ul>
                </section>

                <section>
                  <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                    ⚠️ {t('rewards.rules.terms.title', { default: 'Terms & Conditions' })}
                  </h3>
                  <ul className="space-y-2 list-none">
                    <li className="flex items-start gap-2">
                      <span className="text-red-400 mt-0.5">•</span>
                      <span>{t('rewards.rules.terms.rule1', { default: 'All rewards are subject to verification' })}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-400 mt-0.5">•</span>
                      <span>{t('rewards.rules.terms.rule2', { default: 'KING.VIP reserves the right to modify rewards program' })}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-400 mt-0.5">•</span>
                      <span>{t('rewards.rules.terms.rule3', { default: 'Abuse of the rewards system may result in account suspension' })}</span>
                    </li>
                  </ul>
                </section>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-white/10 bg-white/5">
              <div className="flex gap-3">
                <button
                  onClick={() => handleNavigation('/en/promotions')}
                  className="flex-1 bg-white/10 hover:bg-white/15 text-white rounded-lg py-2.5 text-sm font-semibold transition-all duration-200 hover:scale-105"
                >
                  🎁 Go to Promotions
                </button>
                <button
                  onClick={() => handleNavigation('/en/vip-club')}
                  className="flex-1 pill text-white rounded-lg py-2.5 text-sm font-semibold transition-all duration-200 hover:scale-105"
                >
                  👑 VIP Benefits
                </button>
              </div>
              <button
                onClick={onClose}
                className="w-full mt-3 btn-cta rounded-lg py-2.5 text-sm font-semibold text-white"
              >
                {t('common.close', { default: 'Close' })}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
