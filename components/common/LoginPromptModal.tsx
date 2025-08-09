'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';
import { useThemeStore } from '@/lib/themeStore';
import { getThemeStyle, getThemeGradientStyle, getThemeBgStyle, getThemeTextColor } from '@/utils/themeColors';

interface Game {
  title: string;
  provider: string;
  icon: string;
}

interface LoginPromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
  game: Game;
}

export default function LoginPromptModal({ 
  isOpen, 
  onClose, 
  onLogin, 
  game 
}: LoginPromptModalProps) {
  const { theme } = useThemeStore();
  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          className="fixed inset-0 z-[99999] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={onClose}
          />
          
          {/* Background blur effect */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${game.icon})`,
              filter: 'blur(20px) brightness(0.2)'
            }}
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ 
              duration: 0.3, 
              ease: "easeInOut"
            }}
            className="relative w-full max-w-md mx-auto"
          >
            {/* Modal Card */}
            <div className="bg-gradient-to-b from-white to-gray-50/80 backdrop-blur-md border border-white/30 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl rounded-2xl p-6 relative overflow-hidden">
              {/* Close button */}
              <button 
                onClick={onClose}
                className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors p-1.5 rounded-full hover:bg-gray-100/50 z-10"
                aria-label="Close modal"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              {/* Game Icon */}
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 rounded-xl overflow-hidden drop-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-[0_0_8px_rgba(255,255,255,0.4)] ring-2 ring-white/20">
                  <img
                    src={game.icon}
                    alt={game.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = '/images/game-placeholder.jpg';
                    }}
                  />
                </div>
              </div>
              
              {/* Login Required Badge */}
              <div className="flex justify-center mb-4">
                <span className="bg-gray-100 text-gray-700 text-xs px-2 py-0.5 rounded-full font-medium inline-flex items-center gap-1">
                  🔒 Login Required
                </span>
              </div>
              
              {/* Title */}
              <div className="text-center mb-4">
                <h2 id="modal-title" className="text-2xl font-bold text-gray-900 mb-1">
                  Win Big on {game.title}
                </h2>
                <p className="text-sm text-gray-600">
                  by {game.provider}
                </p>
              </div>
              
              {/* Description */}
              <div className="text-center mb-6">
                <p className="text-gray-700 leading-relaxed text-sm">
                  Enjoy bonuses, cashback & huge wins — login to start playing <span className="font-semibold" style={{ color: getThemeTextColor(theme) }}>{game.title}</span> now!
                </p>
              </div>
              
              {/* CTA Buttons */}
              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onLogin}
                  className="w-full py-3.5 text-white rounded-full font-bold shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:brightness-105 active:scale-[0.98] transition-all duration-200 ease-out flex items-center justify-center gap-2 text-base"
                  style={getThemeGradientStyle(theme)}
                >
                  <span>▶</span>
                  <span>Play Now</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="w-full py-3 border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 font-medium"
                >
                  Continue Browsing
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
} 