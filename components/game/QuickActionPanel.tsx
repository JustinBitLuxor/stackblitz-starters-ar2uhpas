'use client';

import React from 'react';
import { 
  RefreshCw, 
  Maximize2, 
  Minimize2, 
  DollarSign, 
  Gift, 
  ArrowLeft,
  Heart
} from 'lucide-react';

interface QuickActionPanelProps {
  onRefresh: () => void;
  onFullscreen: () => void;
  onBack: () => void;
  onDeposit: () => void;
  onRewards: () => void;
  isFullscreen: boolean;
  isLoading: boolean;
}

export default function QuickActionPanel({
  onRefresh,
  onFullscreen,
  onBack,
  onDeposit,
  onRewards,
  isFullscreen,
  isLoading
}: QuickActionPanelProps) {
  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-40 bg-black/60 backdrop-blur-md rounded-2xl border border-white/20 p-2">
      <div className="flex items-center gap-2">
        {/* 充值按钮 */}
        <button
          onClick={onDeposit}
          className="flex flex-col items-center gap-1 p-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all duration-200 min-w-[60px]"
        >
          <DollarSign className="w-4 h-4" />
          <span className="text-xs font-medium">DEPOSIT</span>
        </button>
        
        {/* 奖励按钮 */}
        <button
          onClick={onRewards}
          className="flex flex-col items-center gap-1 p-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-xl hover:from-yellow-600 hover:to-orange-600 transition-all duration-200 min-w-[60px]"
        >
          <Gift className="w-4 h-4" />
          <span className="text-xs font-medium">REWARDS</span>
        </button>
        
        {/* 分隔线 */}
        <div className="w-px h-8 bg-white/20"></div>
        
        {/* 收藏按钮 */}
        <button className="flex items-center justify-center w-10 h-10 bg-purple-500/80 text-white rounded-full hover:bg-purple-500 transition-all duration-200">
          <Heart className="w-5 h-5" />
        </button>
        
        {/* 刷新按钮 */}
        <button
          onClick={onRefresh}
          disabled={isLoading}
          className="flex items-center justify-center w-10 h-10 bg-blue-500/80 text-white rounded-full hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
        </button>
        
        {/* 返回按钮 */}
        <button
          onClick={onBack}
          className="flex items-center justify-center w-10 h-10 bg-red-500/80 text-white rounded-full hover:bg-red-500 transition-all duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
} 