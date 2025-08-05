"use client";

import React, { useState, useMemo } from 'react';
import { Star, ArrowRight, Gift, Coins, Trophy, Zap, Target, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';

// Reward categories for non-logged in users
const rewardCategories = [
  { key: 'welcome', label: 'Welcome', icon: Gift, color: 'from-green-500 to-emerald-500' },
  { key: 'daily', label: 'Daily', icon: Trophy, color: 'from-blue-500 to-cyan-500' },
  { key: 'weekly', label: 'Weekly', icon: Zap, color: 'from-purple-500 to-indigo-500' },
  { key: 'special', label: 'Special', icon: Target, color: 'from-pink-500 to-rose-500' },
];

// Sample rewards data for non-logged in users
const sampleRewardsData = [
  {
    id: 'welcome-bonus',
    title: 'Welcome Bonus',
    desc: 'Get ₱100 bonus for new players. Register now and claim your welcome gift!',
    amount: '₱100',
    status: 'available',
    category: 'welcome',
    icon: Gift,
    bgGradient: 'from-green-500 to-emerald-500',
    highlight: true,
  },
  {
    id: 'daily-checkin',
    title: 'Daily Check-in Bonus',
    desc: 'Sign in daily to claim your bonus. Consecutive days earn extra rewards!',
    amount: '₱50',
    status: 'preview',
    category: 'daily',
    icon: Trophy,
    bgGradient: 'from-blue-500 to-cyan-500',
    highlight: false,
  },
  {
    id: 'weekly-cashback',
    title: 'Weekly Cashback',
    desc: 'Get cashback based on your weekly betting amount. Higher rates for VIP members.',
    amount: 'Up to ₱1,250',
    status: 'preview',
    category: 'weekly',
    icon: Coins,
    bgGradient: 'from-purple-500 to-indigo-500',
    highlight: false,
  },
  {
    id: 'referral-bonus',
    title: 'Referral Bonus',
    desc: 'Invite friends and earn rewards for each successful referral.',
    amount: '₱200',
    status: 'preview',
    category: 'special',
    icon: Users,
    bgGradient: 'from-pink-500 to-rose-500',
    highlight: false,
  },
  {
    id: 'birthday-bonus',
    title: 'Birthday Bonus',
    desc: 'Celebrate your birthday with us and receive a special birthday bonus!',
    amount: '₱500',
    status: 'preview',
    category: 'special',
    icon: Star,
    bgGradient: 'from-pink-500 to-rose-500',
    highlight: false,
  },
];

export default function RewardsPage() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('all');

  // Filter rewards
  const filteredRewards = activeCategory === 'all' 
    ? sampleRewardsData 
    : sampleRewardsData.filter(reward => reward.category === activeCategory);

  // Handle login/register
  const handleAuthAction = (action: 'login' | 'register') => {
    console.log(`${action} action triggered`);
    // TODO: Implement authentication flow
  };

  // Get status style
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-600 border-green-200';
      case 'preview':
        return 'bg-blue-100 text-blue-600 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-500 border-gray-200';
    }
  };

  // Get status text
  const getStatusText = (status: string) => {
    switch (status) {
      case 'available':
        return 'Available';
      case 'preview':
        return 'Preview';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-14 pb-20 px-4">
      {/* Hero Section for Non-logged in Users */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 mb-6 shadow-lg relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute right-0 top-0 w-40 h-40 bg-white/10 rounded-full blur-3xl pointer-events-none" style={{transform:'translate(30%,-30%)'}} />
        <div className="absolute left-0 bottom-0 w-32 h-32 bg-yellow-400/20 rounded-full blur-2xl pointer-events-none" style={{transform:'translate(-20%,20%)'}} />
        
        <div className="relative z-10 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <Gift size={32} className="text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Amazing Rewards Await</h1>
          <p className="text-white/80 text-sm mb-6">Join thousands of players enjoying exclusive bonuses and rewards</p>
          
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => handleAuthAction('register')}
              className="px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold shadow-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-105"
            >
              Join Now
            </button>
            <button
              onClick={() => handleAuthAction('login')}
              className="px-6 py-3 bg-white/20 text-white border border-white/30 rounded-xl font-semibold hover:bg-white/30 transition-all duration-200"
            >
              Sign In
            </button>
          </div>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="mb-6">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
              activeCategory === 'all'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            All
          </button>
          {rewardCategories.map((category) => (
            <button
              key={category.key}
              onClick={() => setActiveCategory(category.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 flex items-center gap-1 ${
                activeCategory === category.key
                  ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <category.icon size={14} />
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Rewards Cards */}
      <div className="space-y-4 mb-8">
        {filteredRewards.map((reward) => (
          <div key={reward.id} className={`bg-white rounded-2xl shadow-sm border overflow-hidden transition-all duration-200 ${
            reward.highlight ? 'bg-gradient-to-r from-blue-600 to-purple-600 shadow-md' : 'border-gray-100'
          }`}>
            <div className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${reward.bgGradient} flex items-center justify-center shadow-lg`}>
                    <reward.icon size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-lg mb-1">{reward.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{reward.desc}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900 mb-1">{reward.amount}</div>
                  <span className={`text-xs px-2 py-1 rounded-full border ${getStatusStyle(reward.status)}`}>
                    {getStatusText(reward.status)}
                  </span>
                </div>
              </div>

              <button
                onClick={() => handleAuthAction(reward.status === 'available' ? 'register' : 'login')}
                className={`w-full py-3 rounded-xl font-medium transition-all duration-200 ${
                  reward.highlight
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white  hover:to-pink-600 shadow-lg hover:shadow-xl transform hover:scale-[1.02]'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {reward.status === 'available' ? 'Claim Now' : 'Sign In to Claim'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* VIP Club Promotion */}
      <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-6 mb-6 shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" style={{transform:'translate(30%,-30%)'}} />
        
        <div className="relative z-10 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Star size={24} className="text-white" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Unlock VIP Benefits</h3>
          <p className="text-white/80 text-sm mb-4">Join our VIP Club for exclusive rewards and higher cashback rates</p>
          <button
            onClick={() => router.push('/vip')}
            className="px-6 py-3 bg-white text-orange-600 rounded-xl font-semibold shadow-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 flex items-center gap-2 mx-auto"
          >
            Explore VIP Club
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-center">
        <h3 className="text-xl font-bold text-white mb-2">Ready to Start Earning?</h3>
        <p className="text-white/80 text-sm mb-4">Join now and unlock all rewards instantly!</p>
        <button
          onClick={() => handleAuthAction('register')}
          className="px-8 py-3 bg-white text-blue-600 rounded-xl font-semibold shadow-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-105"
        >
          Get Started Now
        </button>
      </div>
    </div>
  );
} 