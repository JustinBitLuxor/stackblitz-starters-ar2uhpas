'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Crown, Star, Gift, Zap } from 'lucide-react';
import { VipTier } from '@/data/vip/benefits';
import { useVip } from '@/hooks/useVip';
import { useThemeStore } from '@/lib/themeStore';
import { getThemeTextColor, getThemeGradientStyle, getThemeBgStyle, getThemePrimaryColor } from '@/utils/themeColors';


interface VipLevelCarouselProps {
  tiers: VipTier[];
  className?: string;
  onActiveIndexChange?: (index: number) => void;
}

// VIP等级对应的persona图片映射
const getVipPersonaImage = (tierName: string) => {
  const tierMap: { [key: string]: string } = {
    'Bronze': '/images/vip/persona/8fcfd0d02a3d367898f49563faa1e532.avif', // 简单朴素的青铜风格
    'Silver': '/images/vip/persona/215c193590b4272538e4e553b1144e58.avif', // 优雅精致的白银风格
    'Gold': '/images/vip/persona/6f1cf1f301d4a46a0555315fa91f116e.avif', // 豪华尊贵的黄金风格
    'Platinum': '/images/vip/persona/877784eec7f1d2dc66b275ed92f7421f.avif', // 奢华高端的铂金风格
    'Diamond': '/images/vip/persona/1365a285b7e01b9a350cdff9edc3695a.avif', // 极致奢华的钻石风格
    'King': '/images/vip/persona/5277451eed87b5869580f9152cebf6e6.avif', // 王者风范的King风格
  };
  
  return tierMap[tierName] || '/images/vip/persona/8fcfd0d02a3d367898f49563faa1e532.avif';
};

// 从JSON文件提取特权信息 - 菲律宾市场优化版
const getTierPrivileges = (tierName: string) => {
  const privilegeMap: { [key: string]: { unlocked: string[], locked: string[] } } = {
    'Bronze': {
      unlocked: [
        'Basic Cashback 0.3%',
        'Philippine Support',
        'Free SMS Notifications',
        'Local Bank Transfer',
        'Tagalog Customer Support',
        'GCash & PayMaya Support'
      ],
      locked: [
        'Edit Nickname',
        'Community Reply',
        'Live Room Chat',
        'Share Red Package',
        'Exclusive Achievement',
        'Birthday Bonus',
        'Priority Withdrawal'
      ]
    },
    'Silver': {
      unlocked: [
        'Enhanced Cashback 0.6%',
        'Philippine Support',
        'Edit Nickname',
        'Priority Withdrawal',
        'Extended Support Hours',
        'Birthday Bonus (₱100)',
        'GCash & PayMaya Support',
        'Local Bank Transfer'
      ],
      locked: [
        'Community Reply',
        'Live Room Chat',
        'Share Red Package',
        'Exclusive Achievement',
        'Monthly Reload Bonus',
        'VIP Support Line'
      ]
    },
    'Gold': {
      unlocked: [
        'Premium Cashback 1.2%',
        'Philippine Support',
        'Edit Nickname',
        'Community Reply',
        'Live Room Chat',
        'Share Red Package',
        'VIP Support Line',
        'Monthly Reload Bonus (₱500)',
        'Free Game Credits (₱200/week)',
        'Priority Tournament Access',
        'GCash & PayMaya Support'
      ],
      locked: [
        'Exclusive Achievement',
        'Personal Account Manager',
        'Weekly Reload Bonus'
      ]
    },
    'Platinum': {
      unlocked: [
        'Elite Cashback 2.0%',
        'Philippine Support',
        'Edit Nickname',
        'Community Reply',
        'Live Room Chat',
        'Share Red Package',
        'Exclusive Achievement',
        'Personal Account Manager',
        'Weekly Reload Bonus (₱1000)',
        'Exclusive Game Access',
        'VIP Events Invitation',
        'Free Hotel Stays (Local Casinos)',
        'GCash & PayMaya Support'
      ],
      locked: [
        '24/7 Dedicated Support',
        'Daily Reload Bonus',
        'Luxury Gifts Delivery'
      ]
    },
    'Diamond': {
      unlocked: [
        'Royal Cashback 2.5%',
        'Philippine Support',
        'Edit Nickname',
        'Community Reply',
        'Live Room Chat',
        'Share Red Package',
        'Exclusive Achievement',
        '24/7 Dedicated Support',
        'Daily Reload Bonus (₱2000)',
        'Exclusive Tournaments',
        'Luxury Gifts Delivery',
        'Airport Transfer Service',
        'Casino Host Service',
        'GCash & PayMaya Support'
      ],
      locked: [
        'Personal VIP Manager',
        'Unlimited Reload Bonus',
        'Private Gaming Sessions'
      ]
    },
    'Royal': {
      unlocked: [
        'Legendary Cashback 3.0%',
        'Philippine Support',
        'Edit Nickname',
        'Community Reply',
        'Live Room Chat',
        'Share Red Package',
        'Exclusive Achievement',
        'Personal VIP Manager',
        'Unlimited Reload Bonus',
        'Exclusive Game Development Input',
        'Luxury Travel Packages',
        'Private Gaming Sessions',
        'Celebrity Meet & Greet',
        'GCash & PayMaya Support'
      ],
      locked: [
        'All-inclusive VIP Experience',
        'Custom Game Development',
        'Private Jet Service'
      ]
    },
    'King': {
      unlocked: [
        'Ultimate Cashback 3.5%',
        'Philippine Support',
        'Edit Nickname',
        'Community Reply',
        'Live Room Chat',
        'Share Red Package',
        'Exclusive Achievement',
        'All-inclusive VIP Experience',
        'Custom Game Development',
        'Private Jet Service',
        'Luxury Villa Stays',
        'Exclusive Investment Opportunities',
        'Platform Ownership Benefits',
        'GCash & PayMaya Support'
      ],
      locked: []
    }
  };
  
  return privilegeMap[tierName] || { unlocked: [], locked: [] };
};

// 根据截图2数据获取VIP等级福利信息
const getTierBenefits = (tierName: string) => {
  const benefitsMap: { [key: string]: { 
    depositBack: number, 
    cashback: number, 
    totalUpgradeReward: number, 
    totalGiftPackages: number,
    experienceRange: { min: number, max: number }
  } } = {
    'Bronze': {
      depositBack: 0.1,
      cashback: 0.3,
      totalUpgradeReward: 0.6, // 0.12 * 5 levels
      totalGiftPackages: 5, // 新手礼包1 × 5
      experienceRange: { min: 402, max: 55320 } // Level 1-9 total experience
    },
    'Silver': {
      depositBack: 0.3,
      cashback: 0.6,
      totalUpgradeReward: 3.7, // 0.37 * 10 levels
      totalGiftPackages: 10, // 新手礼包1 × 5 + 成长礼包 × 5
      experienceRange: { min: 55320, max: 391702 } // Level 10-19 total experience
    },
    'Gold': {
      depositBack: 0.6,
      cashback: 1.2,
      totalUpgradeReward: 7.2, // 0.72 * 10 levels
      totalGiftPackages: 10,
      experienceRange: { min: 391702, max: 800000 } // Estimated range
    },
    'Platinum': {
      depositBack: 1.0,
      cashback: 2.0,
      totalUpgradeReward: 11.5, // 1.15 * 10 levels
      totalGiftPackages: 10,
      experienceRange: { min: 800000, max: 1200000 } // Estimated range
    },
    'Diamond': {
      depositBack: 1.5,
      cashback: 2.5,
      totalUpgradeReward: 16.7, // 1.67 * 10 levels
      totalGiftPackages: 10,
      experienceRange: { min: 1200000, max: 1800000 } // Estimated range
    },
    'Royal': {
      depositBack: 1.8,
      cashback: 3.0,
      totalUpgradeReward: 22.6, // 2.26 * 10 levels
      totalGiftPackages: 10,
      experienceRange: { min: 1800000, max: 2500000 } // Estimated range
    },
    'King': {
      depositBack: 2.0,
      cashback: 3.5,
      totalUpgradeReward: 29.2, // 2.92 * 10 levels
      totalGiftPackages: 10,
      experienceRange: { min: 2500000, max: 3000000 } // Estimated range
    }
  };
  
  return benefitsMap[tierName] || { 
    depositBack: 0, 
    cashback: 0, 
    totalUpgradeReward: 0, 
    totalGiftPackages: 0,
    experienceRange: { min: 0, max: 0 }
  };
};

const VipLevelCarousel: React.FC<VipLevelCarouselProps> = ({ tiers, className, onActiveIndexChange }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { isLoggedIn } = useVip();

  const scrollToIndex = (index: number) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cardWidth = container.offsetWidth * 0.8; // 80% of container width
      const scrollPosition = index * cardWidth;
      container.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
      });
      setActiveIndex(index);
      onActiveIndexChange?.(index);
    }
  };

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cardWidth = container.offsetWidth * 0.8;
      const newIndex = Math.round(container.scrollLeft / cardWidth);
      if (newIndex !== activeIndex) {
        setActiveIndex(newIndex);
        onActiveIndexChange?.(newIndex);
      }
    }
  };

  const activeTier = tiers[activeIndex];

  return (
    <div className={`${className || ''}`}>
      {/* 简化的轮播卡片 */}
      <div className="mb-6">
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {tiers.map((tier, index) => (
            <div key={tier.tier_name} className="flex-shrink-0 w-4/5 snap-center">
              <VipTierCard 
                tier={tier}
                isActive={activeIndex === index}
              />
            </div>
          ))}
        </div>
      </div>

      {/* 当前等级详细信息 */}
      <VipTierInfo tier={activeTier} />
    </div>
  );
};

// 优化的VIP等级卡片 - 使用persona图片作为logo，优化布局间距
interface VipTierCardProps {
  tier: VipTier;
  isActive: boolean;
}

const VipTierCard: React.FC<VipTierCardProps> = ({ tier, isActive }) => {
  const { theme } = useThemeStore();
  const personaImage = getVipPersonaImage(tier.tier_name);
  const benefits = getTierBenefits(tier.tier_name);

  return (
    <div className={`card border-2 transition-all duration-300 ${
      isActive 
        ? 'opacity-100' 
        : 'border-gray-200 opacity-60'
    }`} style={isActive ? { borderColor: getThemePrimaryColor(theme) } : {}}>
      <div className="p-3">
        {/* 左上角整体布局 - 更紧凑 */}
        <div className="flex items-start gap-2">
          {/* 左侧：VIP Persona图片 */}
          <div className="flex-shrink-0">
            <img 
              src={personaImage} 
              alt={`${tier.tier_name} VIP`}
              className="w-10 h-10 rounded-full object-cover border-2 border-gray-200"
            />
          </div>
          
          {/* 右侧：等级信息 - 重新设计布局 */}
          <div className="flex-1 min-w-0">
            {/* 等级名称和级别信息 - 在同一水平线 */}
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-bold text-base text-gray-900 truncate">{tier.tier_name}</h3>
              <p className="text-xs text-gray-500">
                LV{tier.tier_levels[0]} ~ LV{tier.tier_levels[1]}
              </p>
            </div>
            
            {/* 经验值范围 - 放在之前Cashback的位置 */}
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-gray-500">
                {benefits.experienceRange.min.toLocaleString()} ~ {benefits.experienceRange.max.toLocaleString()} XP
              </p>
            </div>
            
            {/* 无实际进度条 - 从头像对齐位置开始 */}
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className="h-2.5 rounded-full"
                style={{ 
                  ...getThemeGradientStyle(theme),
                  width: '0%' 
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 当前等级详细信息 - 显示特权信息
interface VipTierInfoProps {
  tier: VipTier;
}

const VipTierInfo: React.FC<VipTierInfoProps> = ({ tier }) => {
  const { theme } = useThemeStore();
  const privileges = getTierPrivileges(tier.tier_name);
  const benefits = getTierBenefits(tier.tier_name);
  const [activeTab, setActiveTab] = useState<'overview' | 'levels'>('overview');
  
  // 假设用户未登录状态
  const isLoggedIn = false;

  return (
    <div className="bg-white rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm border border-gray-100 p-3">
      <h3 className="font-semibold text-gray-900 mb-3 text-base">{tier.tier_name} Tier Info</h3>
      
      {/* Tab导航 */}
      <div className="flex mb-4 bg-gray-100 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'overview'
              ? 'bg-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
          style={activeTab === 'overview' ? { color: getThemePrimaryColor(theme) } : {}}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('levels')}
          className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'levels'
              ? 'bg-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
          style={activeTab === 'levels' ? { color: getThemePrimaryColor(theme) } : {}}
        >
          Level Details
        </button>
      </div>

      {/* Tab内容 */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          {/* 等级权益 */}
          <div>
            <h4 className="font-medium text-gray-900 text-sm mb-2">Tier Benefits</h4>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-gray-50 rounded-lg p-2 text-center">
                <div className="text-base font-bold" style={{ color: getThemeTextColor(theme) }}>{benefits.depositBack}%</div>
                <div className="text-xs" style={{ color: getThemeTextColor(theme) }}>Max Reload Bonus</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-2 text-center">
                <div className="text-base font-bold" style={{ color: getThemeTextColor(theme) }}>{benefits.cashback}%</div>
                <div className="text-xs" style={{ color: getThemeTextColor(theme) }}>Max Cashback</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-2 text-center">
                <div className="text-base font-bold" style={{ color: getThemeTextColor(theme) }}>₱{benefits.totalUpgradeReward}</div>
                <div className="text-xs" style={{ color: getThemeTextColor(theme) }}>Total Rewards</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-2 text-center">
                <div className="text-base font-bold" style={{ color: getThemeTextColor(theme) }}>{benefits.totalGiftPackages}</div>
                <div className="text-xs" style={{ color: getThemeTextColor(theme) }}>Total Gifts</div>
              </div>
            </div>
          </div>

          {/* 福利特权 */}
          <div className="space-y-3">
            {/* 已解锁福利特权 */}
            {privileges.unlocked.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 text-sm mb-2 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getThemePrimaryColor(theme) }}></div>
                  Unlocked Privileges
                </h4>
                <div className="grid grid-cols-1 gap-2">
                  {privileges.unlocked.slice(0, 6).map((privilege, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-2 flex items-center gap-2">
                      <div className="w-1.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: getThemePrimaryColor(theme) }}></div>
                      <span className="text-sm text-gray-700">{privilege}</span>
                    </div>
                  ))}
                  {privileges.unlocked.length > 6 && (
                    <div className="text-xs text-gray-500 text-center py-1">
                      +{privileges.unlocked.length - 6} more privileges
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 待解锁福利特权 */}
            {privileges.locked.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 text-sm mb-2 flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  Locked Privileges
                </h4>
                <div className="grid grid-cols-1 gap-2">
                  {privileges.locked.slice(0, 4).map((privilege, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-2 flex items-center gap-2">
                      <div className="w-1.5 h-2.5 bg-gray-400 rounded-full flex-shrink-0"></div>
                      <span className="text-sm text-gray-500">{privilege}</span>
                    </div>
                  ))}
                  {privileges.locked.length > 4 && (
                    <div className="text-xs text-gray-500 text-center py-1">
                      +{privileges.locked.length - 4} more privileges
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'levels' && (
        <div className="space-y-4">
          {/* 小等级详情 - 垂直时间线风格 */}
          <div className="relative">
            {/* 等级节点 */}
            {Array.from({ length: tier.tier_levels[1] - tier.tier_levels[0] + 1 }, (_, i) => {
              const level = tier.tier_levels[0] + i;
              const levelData = getLevelData(level);
              const isCurrentLevel = level === 1; // 当前在Level 1
              const isLast = i === tier.tier_levels[1] - tier.tier_levels[0];
              
              return (
                <div key={level} className="relative flex items-start mb-4 last:mb-0">
                  {/* 圆形节点 */}
                  <div className="relative w-8 h-8 z-10">
                    {/* 当前等级显示特殊样式 */}
                    {isCurrentLevel ? (
                      <div className="relative w-8 h-8">
                        {/* 淡主题色外环轨道 */}
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 40 40" style={{ overflow: 'visible' }}>
                          <circle
                            cx="20"
                            cy="20"
                            r="16"
                            stroke={`${getThemePrimaryColor(theme)}40`}
                            strokeWidth="6"
                            fill="none"
                          />
                          {/* 主题色进度指示器 - 根据登录状态显示不同进度 */}
                          <circle
                            cx="20"
                            cy="20"
                            r="16"
                            stroke={getThemePrimaryColor(theme)}
                            strokeWidth="6"
                            strokeLinecap="round"
                            fill="none"
                            strokeDasharray="100.531"
                            strokeDashoffset={isLoggedIn ? "75.398" : "99.474"}
                            style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
                          />
                        </svg>
                      </div>
                    ) : (
                      /* 其他等级: 粗灰色外圈 */
                      <div className="w-8 h-8 rounded-full border-4 border-gray-300 bg-transparent relative">
                      </div>
                    )}
                    
                    {/* 虚线连接 - 除了最后一个节点 */}
                    {!isLast && (
                      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-0.5 h-4 border-l border-dashed border-gray-300"></div>
                    )}
                  </div>
                  
                  {/* 等级信息 */}
                  <div className="flex-1 ml-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-gray-900">
                          Level {level}
                        </h4>
                        <p className="text-xs text-gray-500">
                          {isCurrentLevel ? '0 out of ' : ''}{levelData.requiredXP.toLocaleString()} XP
                        </p>
                      </div>
                      
                      <div className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium" style={{ color: getThemeTextColor(theme) }}>
                        ₱{levelData.upgradeReward}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// 获取小等级数据
const getLevelData = (level: number) => {
  // 根据图片中的数据计算
  const baseXP = 320;
  const xpMultiplier = Math.pow(1.3, level - 1);
  const requiredXP = Math.round(baseXP * xpMultiplier);
  
  // 升级奖励（根据等级递增，使用实际货币数值）
  const upgradeReward = (0.12 * level).toFixed(2);
  
  return {
    requiredXP,
    upgradeReward
  };
};

export default VipLevelCarousel; 