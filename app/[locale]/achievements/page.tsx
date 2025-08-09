"use client";
import { useState } from 'react';
import { Trophy, Target, Star, Lock, Unlock, Award, TrendingUp, Users, Zap, Crown, Medal, Flag, Gamepad2, X } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { getThemeStyle, getThemeGradientStyle, getThemeBgStyle } from '@/utils/themeColors';
import { useThemeStore } from '@/lib/themeStore';

// Achievement Categories
const achievementCategories = {
  sports: {
    title: "Sport Medals",
    icon: <Target size={20} className="text-blue-500" />,
    achievements: [
      {
        id: "cricket_bets",
        name: "Cricket bets",
        icon: <Target size={24} />,
        levels: [
          { requirement: 50, reward: "Medal 1", unlocked: false },
          { requirement: 150, reward: "Medal 2", unlocked: false },
          { requirement: 750, reward: "Medal 3", unlocked: false },
          { requirement: 1500, reward: "Medal 4", unlocked: false }
        ],
        currentProgress: 0,
        nextTarget: 50
      },
      {
        id: "football_bets",
        name: "Football bets",
        icon: <Flag size={24} />,
        levels: [
          { requirement: 50, reward: "Medal 1", unlocked: false },
          { requirement: 150, reward: "Medal 2", unlocked: false },
          { requirement: 750, reward: "Medal 3", unlocked: false },
          { requirement: 1500, reward: "Medal 4", unlocked: false }
        ],
        currentProgress: 0,
        nextTarget: 50
      },
      {
        id: "basketball_bets",
        name: "Basketball bets",
        icon: <Medal size={24} />,
        levels: [
          { requirement: 50, reward: "Medal 1", unlocked: false },
          { requirement: 150, reward: "Medal 2", unlocked: false },
          { requirement: 750, reward: "Medal 3", unlocked: false },
          { requirement: 1500, reward: "Medal 4", unlocked: false }
        ],
        currentProgress: 0,
        nextTarget: 50
      },
      {
        id: "consecutive_wins",
        name: "Consecutive wins",
        icon: <TrendingUp size={24} />,
        levels: [
          { requirement: 5, reward: "Medal 1", unlocked: false },
          { requirement: 10, reward: "Medal 2", unlocked: false },
          { requirement: 20, reward: "Medal 3", unlocked: false },
          { requirement: 50, reward: "Medal 4", unlocked: false }
        ],
        currentProgress: 0,
        nextTarget: 5
      }
    ]
  },
  casino: {
    title: "Casino Medals",
    icon: <Gamepad2 size={20} className="text-purple-600" />,
    achievements: [
      {
        id: "slot_multiplier",
        name: "Slot Multiplier",
        icon: <Zap size={24} />,
        levels: [
          { requirement: "x25", reward: "Medal 1", unlocked: false },
          { requirement: "x50", reward: "Medal 2", unlocked: false },
          { requirement: "x100", reward: "Medal 3", unlocked: false },
          { requirement: "x500", reward: "Medal 4", unlocked: false }
        ],
        currentProgress: "x0",
        nextTarget: "x25"
      },
      {
        id: "live_casino_wins",
        name: "Live Casino Wins",
        icon: <Crown size={24} />,
        levels: [
          { requirement: 10, reward: "Medal 1", unlocked: false },
          { requirement: 50, reward: "Medal 2", unlocked: false },
          { requirement: 100, reward: "Medal 3", unlocked: false },
          { requirement: 500, reward: "Medal 4", unlocked: false }
        ],
        currentProgress: 0,
        nextTarget: 10
      },
      {
        id: "poker_hands",
        name: "Poker Hands",
        icon: <Medal size={24} />,
        levels: [
          { requirement: 25, reward: "Medal 1", unlocked: false },
          { requirement: 100, reward: "Medal 2", unlocked: false },
          { requirement: 250, reward: "Medal 3", unlocked: false },
          { requirement: 1000, reward: "Medal 4", unlocked: false }
        ],
        currentProgress: 0,
        nextTarget: 25
      },
      {
        id: "bingo_cards",
        name: "Bingo Cards",
        icon: <Flag size={24} />,
        levels: [
          { requirement: 5, reward: "Medal 1", unlocked: false },
          { requirement: 20, reward: "Medal 2", unlocked: false },
          { requirement: 50, reward: "Medal 3", unlocked: false },
          { requirement: 100, reward: "Medal 4", unlocked: false }
        ],
        currentProgress: 0,
        nextTarget: 5
      }
    ]
  }
};

export default function AchievementsPage() {
  const { theme } = useThemeStore();
  const [selectedAchievement, setSelectedAchievement] = useState<any>(null);
  const [showAchievementDetails, setShowAchievementDetails] = useState(false);

  // Mock user data
  const isLoggedIn = false; // Change to true when user is logged in
  const userStats = {
    totalAchievements: 0,
    unlockedAchievements: 0,
    totalProgress: 0
  };

  const handleAuthAction = (action: 'login' | 'register') => {
    console.log(`${action} action triggered`);
    // TODO: Implement authentication flow
  };

  const getProgressPercentage = (current: number | string, target: number | string) => {
    if (typeof current === 'string' && typeof target === 'string') {
      // Handle multiplier strings like "x25"
      const currentNum = parseInt(current.replace('x', ''));
      const targetNum = parseInt(target.replace('x', ''));
      return Math.min(100, Math.max(0, (currentNum / targetNum) * 100));
    }
    if (typeof current === 'number' && typeof target === 'number') {
      return Math.min(100, Math.max(0, (current / target) * 100));
    }
    return 0;
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 100) return 'bg-green-500';
    if (percentage >= 75) return 'bg-yellow-500';
    if (percentage >= 50) return 'bg-orange-500';
    return 'bg-gray-300';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-14 pb-20 px-4">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-6 mb-6 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] relative overflow-hidden">
        <div className="absolute right-0 top-0 w-40 h-40 bg-white/10 rounded-full blur-3xl pointer-events-none" style={{transform:'translate(30%,-30%)'}} />
        <div className="absolute left-0 bottom-0 w-32 h-32 bg-yellow-400/20 rounded-full blur-2xl pointer-events-none" style={{transform:'translate(-20%,20%)'}} />
        
        <div className="relative z-10 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <Trophy size={32} className="text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Achievement System</h1>
          <p className="text-white/80 text-sm mb-6">Complete challenges and unlock exclusive medals</p>
          
          {!isLoggedIn && (
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => handleAuthAction('register')}
                className="px-6 py-3 bg-white text-orange-600 rounded-xl font-semibold shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:bg-gray-50 transition-all duration-200 transform hover:scale-105"
              >
                Start Earning
              </button>
              <button
                onClick={() => handleAuthAction('login')}
                className="px-6 py-3 bg-white/20 text-white border border-white/30 rounded-xl font-semibold hover:bg-white/30 transition-all duration-200"
              >
                Sign In
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Current Stats (if logged in) */}
      {isLoggedIn && (
        <div className="bg-white rounded-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm border border-gray-100 overflow-hidden mb-6">
          <div className="p-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Award size={20} className="text-yellow-500" />
              Your Achievement Stats
            </h2>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{userStats.unlockedAchievements}</div>
                <div className="text-xs text-gray-600">Unlocked</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{userStats.totalAchievements}</div>
                <div className="text-xs text-gray-600">Total</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{userStats.totalProgress}%</div>
                <div className="text-xs text-gray-600">Progress</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sport Medals Section */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          {achievementCategories.sports.icon}
          <h2 className="text-xl font-bold text-gray-900">{achievementCategories.sports.title}</h2>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {achievementCategories.sports.achievements.map((achievement) => (
            <div
              key={achievement.id}
              className="bg-white rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition-all duration-200"
              onClick={() => {
                setSelectedAchievement(achievement);
                setShowAchievementDetails(true);
              }}
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    {achievement.icon}
                  </div>
                  <Lock size={20} className="text-gray-400" />
                </div>
                
                <h3 className="font-semibold text-gray-900 mb-2">{achievement.name}</h3>
                
                <div className="space-y-2">
                  {achievement.levels.map((level, index) => (
                    <div key={index} className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">{level.requirement}</span>
                      <div className="flex items-center gap-1">
                        <span className="text-gray-500">{level.reward}</span>
                        {level.unlocked ? (
                          <Unlock size={12} className="text-green-500" />
                        ) : (
                          <Lock size={12} className="text-gray-400" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Progress</span>
                    <span>{achievement.currentProgress} / {achievement.nextTarget}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className={`h-2.5 rounded-full transition-all duration-300 ${getProgressColor(getProgressPercentage(achievement.currentProgress, achievement.nextTarget))}`}
                      style={{ width: `${getProgressPercentage(achievement.currentProgress, achievement.nextTarget)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Casino Medals Section */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          {achievementCategories.casino.icon}
          <h2 className="text-xl font-bold text-gray-900">{achievementCategories.casino.title}</h2>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {achievementCategories.casino.achievements.map((achievement) => (
            <div
              key={achievement.id}
              className="bg-white rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition-all duration-200"
              onClick={() => {
                setSelectedAchievement(achievement);
                setShowAchievementDetails(true);
              }}
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    {achievement.icon}
                  </div>
                  <Lock size={20} className="text-gray-400" />
                </div>
                
                <h3 className="font-semibold text-gray-900 mb-2">{achievement.name}</h3>
                
                <div className="space-y-2">
                  {achievement.levels.map((level, index) => (
                    <div key={index} className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">{level.requirement}</span>
                      <div className="flex items-center gap-1">
                        <span className="text-gray-500">{level.reward}</span>
                        {level.unlocked ? (
                          <Unlock size={12} className="text-green-500" />
                        ) : (
                          <Lock size={12} className="text-gray-400" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Progress</span>
                    <span>{achievement.currentProgress} / {achievement.nextTarget}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className={`h-2.5 rounded-full transition-all duration-300 ${getProgressColor(getProgressPercentage(achievement.currentProgress, achievement.nextTarget))}`}
                      style={{ width: `${getProgressPercentage(achievement.currentProgress, achievement.nextTarget)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievement Details Modal */}
      {showAchievementDetails && selectedAchievement && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">{selectedAchievement.name}</h3>
                <button
                  onClick={() => setShowAchievementDetails(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <X size={16} className="text-gray-600" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    {selectedAchievement.icon}
                  </div>
                  <p className="text-sm text-gray-600">To earn medals complete {selectedAchievement.name.toLowerCase()}.</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Next: {selectedAchievement.nextTarget}</span>
                    <span>Count: {selectedAchievement.currentProgress}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(getProgressPercentage(selectedAchievement.currentProgress, selectedAchievement.nextTarget))}`}
                      style={{ width: `${getProgressPercentage(selectedAchievement.currentProgress, selectedAchievement.nextTarget)}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900">Medal Levels:</h4>
                                     {selectedAchievement.levels.map((level: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-xs font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">Medal {index + 1}</div>
                          <div className="text-sm text-gray-600">{level.requirement} {selectedAchievement.name.toLowerCase()}</div>
                        </div>
                      </div>
                      {level.unlocked ? (
                        <Unlock size={16} className="text-green-500" />
                      ) : (
                        <Lock size={16} className="text-gray-400" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-6 text-center">
        <h3 className="text-xl font-bold text-white mb-2">Ready to Earn Achievements?</h3>
        <p className="text-white/80 text-sm mb-4">Start playing and unlock exclusive medals!</p>
        <button
          onClick={() => handleAuthAction('register')}
          className="px-8 py-3 bg-white text-orange-600 rounded-xl font-semibold shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:bg-gray-50 transition-all duration-200 transform hover:scale-105"
        >
          Start Playing
        </button>
      </div>
    </div>
  );
} 