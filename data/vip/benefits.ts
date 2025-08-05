export interface VipTier {
  tier_name: string;
  tier_levels: [number, number];
  color: string;
  icon: string;
  base_benefits: {
    cashback_rate: number;
    deposit_back: number;
    level_up_reward: number;
    gift_package: string;
    edit_nickname: boolean;
    reply_community: boolean;
    live_room_chat: boolean;
    share_red_package: boolean;
    exclusive_achievement: boolean;
  };
  philippine_specific_benefits: string[];
  achievement: string;
  description: string;
  total_experience: number;
  total_gift_packages: number;
  activated_privileges: string[];
  locked_privileges: string[];
}

export interface VipLevel {
  level: number;
  name: string;
  tier: string;
  requiredAmount: number;
  color: string;
  icon: string;
  cashback_rate: number;
  deposit_back: number;
  level_up_reward: number;
  gift_package: string;
  philippine_benefits: string[];
  achievement: string;
  experience_needed: number;
  gift_package_count: number;
}

export const vipTiers: VipTier[] = [
  {
    tier_name: "Bronze",
    tier_levels: [1, 5],
    color: "from-amber-600 to-amber-700",
    icon: "🥉",
    base_benefits: {
      cashback_rate: 0.3,
      deposit_back: 0.1,
      level_up_reward: 0.12,
      gift_package: "神秘礼包",
      edit_nickname: false,
      reply_community: false,
      live_room_chat: false,
      share_red_package: false,
      exclusive_achievement: false
    },
    philippine_specific_benefits: [
      "Free SMS notifications",
      "Local bank transfer support",
      "Tagalog customer support"
    ],
    achievement: "新锐成长者（Bronze）",
    description: "Beginner tier - Start your VIP journey",
    total_experience: 15000,
    total_gift_packages: 8,
    activated_privileges: [
      "基础现金返还",
      "菲律宾专属支持",
      "短信通知服务"
    ],
    locked_privileges: [
      "昵称编辑",
      "社区回复",
      "直播间聊天",
      "红包分享",
      "专属成就"
    ]
  },
  {
    tier_name: "Silver",
    tier_levels: [6, 15],
    color: "from-gray-400 to-gray-500",
    icon: "🥈",
    base_benefits: {
      cashback_rate: 0.6,
      deposit_back: 0.3,
      level_up_reward: 0.37,
      gift_package: "神秘礼包",
      edit_nickname: true,
      reply_community: false,
      live_room_chat: false,
      share_red_package: false,
      exclusive_achievement: false
    },
    philippine_specific_benefits: [
      "Priority withdrawal processing",
      "Extended customer support hours",
      "Birthday bonus (₱100)"
    ],
    achievement: "进阶勇士（Silver）",
    description: "Growing player - Enhanced benefits",
    total_experience: 105000,
    total_gift_packages: 15,
    activated_privileges: [
      "基础现金返还",
      "菲律宾专属支持",
      "短信通知服务",
      "昵称编辑",
      "优先提现处理",
      "延长客服时间",
      "生日奖金"
    ],
    locked_privileges: [
      "社区回复",
      "直播间聊天",
      "红包分享",
      "专属成就"
    ]
  },
  {
    tier_name: "Gold",
    tier_levels: [16, 25],
    color: "from-yellow-500 to-yellow-600",
    icon: "🥇",
    base_benefits: {
      cashback_rate: 1.2,
      deposit_back: 0.6,
      level_up_reward: 0.72,
      gift_package: "神秘礼包",
      edit_nickname: true,
      reply_community: true,
      live_room_chat: true,
      share_red_package: true,
      exclusive_achievement: false
    },
    philippine_specific_benefits: [
      "VIP customer support line",
      "Monthly reload bonus (₱500)",
      "Free game credits (₱200/week)",
      "Priority tournament access"
    ],
    achievement: "尊贵大使（Gold）",
    description: "Elite player - Premium privileges",
    total_experience: 205000,
    total_gift_packages: 25,
    activated_privileges: [
      "基础现金返还",
      "菲律宾专属支持",
      "短信通知服务",
      "昵称编辑",
      "优先提现处理",
      "延长客服时间",
      "生日奖金",
      "社区回复",
      "直播间聊天",
      "红包分享",
      "VIP客服专线",
      "月度充值奖金",
      "免费游戏积分",
      "优先锦标赛"
    ],
    locked_privileges: [
      "专属成就"
    ]
  },
  {
    tier_name: "Platinum",
    tier_levels: [26, 35],
    color: "from-blue-400 to-blue-500",
    icon: "💎",
    base_benefits: {
      cashback_rate: 2.0,
      deposit_back: 1.0,
      level_up_reward: 1.15,
      gift_package: "神秘礼包",
      edit_nickname: true,
      reply_community: true,
      live_room_chat: true,
      share_red_package: true,
      exclusive_achievement: true
    },
    philippine_specific_benefits: [
      "Personal account manager",
      "Weekly reload bonus (₱1000)",
      "Exclusive game access",
      "VIP events invitation",
      "Free hotel stays (local casinos)"
    ],
    achievement: "荣耀骑士（Platinum）",
    description: "Prestigious player - Exclusive access",
    total_experience: 305000,
    total_gift_packages: 35,
    activated_privileges: [
      "基础现金返还",
      "菲律宾专属支持",
      "短信通知服务",
      "昵称编辑",
      "优先提现处理",
      "延长客服时间",
      "生日奖金",
      "社区回复",
      "直播间聊天",
      "红包分享",
      "VIP客服专线",
      "月度充值奖金",
      "免费游戏积分",
      "优先锦标赛",
      "专属成就",
      "个人账户经理",
      "周度充值奖金",
      "专属游戏访问",
      "VIP活动邀请",
      "免费酒店住宿"
    ],
    locked_privileges: []
  },
  {
    tier_name: "Diamond",
    tier_levels: [36, 42],
    color: "style={getThemeGradientStyle(currentTheme)}",
    icon: "💎",
    base_benefits: {
      cashback_rate: 2.5,
      deposit_back: 1.5,
      level_up_reward: 1.67,
      gift_package: "神秘礼包",
      edit_nickname: true,
      reply_community: true,
      live_room_chat: true,
      share_red_package: true,
      exclusive_achievement: true
    },
    philippine_specific_benefits: [
      "24/7 dedicated support",
      "Daily reload bonus (₱2000)",
      "Exclusive tournaments",
      "Luxury gifts delivery",
      "Airport transfer service",
      "Casino host service"
    ],
    achievement: "至尊王者（Diamond）",
    description: "Royal player - Ultimate privileges",
    total_experience: 420000,
    total_gift_packages: 42,
    activated_privileges: [
      "基础现金返还",
      "菲律宾专属支持",
      "短信通知服务",
      "昵称编辑",
      "优先提现处理",
      "延长客服时间",
      "生日奖金",
      "社区回复",
      "直播间聊天",
      "红包分享",
      "VIP客服专线",
      "月度充值奖金",
      "免费游戏积分",
      "优先锦标赛",
      "专属成就",
      "个人账户经理",
      "周度充值奖金",
      "专属游戏访问",
      "VIP活动邀请",
      "免费酒店住宿",
      "24/7专属支持",
      "每日充值奖金",
      "专属锦标赛",
      "豪华礼品配送",
      "机场接送服务",
      "赌场接待服务"
    ],
    locked_privileges: []
  },
  {
    tier_name: "Royal",
    tier_levels: [43, 48],
    color: "from-red-500 to-red-600",
    icon: "👑",
    base_benefits: {
      cashback_rate: 3.0,
      deposit_back: 1.8,
      level_up_reward: 2.26,
      gift_package: "神秘礼包",
      edit_nickname: true,
      reply_community: true,
      live_room_chat: true,
      share_red_package: true,
      exclusive_achievement: true
    },
    philippine_specific_benefits: [
      "Personal VIP manager",
      "Unlimited reload bonus",
      "Exclusive game development input",
      "Luxury travel packages",
      "Private gaming sessions",
      "Celebrity meet & greet"
    ],
    achievement: "皇家贵族（Royal）",
    description: "Royal player - Legendary status",
    total_experience: 480000,
    total_gift_packages: 48,
    activated_privileges: [
      "基础现金返还",
      "菲律宾专属支持",
      "短信通知服务",
      "昵称编辑",
      "优先提现处理",
      "延长客服时间",
      "生日奖金",
      "社区回复",
      "直播间聊天",
      "红包分享",
      "VIP客服专线",
      "月度充值奖金",
      "免费游戏积分",
      "优先锦标赛",
      "专属成就",
      "个人账户经理",
      "周度充值奖金",
      "专属游戏访问",
      "VIP活动邀请",
      "免费酒店住宿",
      "24/7专属支持",
      "每日充值奖金",
      "专属锦标赛",
      "豪华礼品配送",
      "机场接送服务",
      "赌场接待服务",
      "个人VIP经理",
      "无限充值奖金",
      "专属游戏开发建议",
      "豪华旅行套餐",
      "私人游戏会话",
      "名人见面会"
    ],
    locked_privileges: []
  },
  {
    tier_name: "King",
    tier_levels: [49, 50],
    color: "from-indigo-500 to-indigo-600",
    icon: "👑",
    base_benefits: {
      cashback_rate: 3.5,
      deposit_back: 2.0,
      level_up_reward: 2.92,
      gift_package: "神秘礼包",
      edit_nickname: true,
      reply_community: true,
      live_room_chat: true,
      share_red_package: true,
      exclusive_achievement: true
    },
    philippine_specific_benefits: [
      "All-inclusive VIP experience",
      "Custom game development",
      "Private jet service",
      "Luxury villa stays",
      "Exclusive investment opportunities",
      "Platform ownership benefits"
    ],
    achievement: "王者殿下（King）",
    description: "King player - Ultimate power",
    total_experience: 500000,
    total_gift_packages: 50,
    activated_privileges: [
      "基础现金返还",
      "菲律宾专属支持",
      "短信通知服务",
      "昵称编辑",
      "优先提现处理",
      "延长客服时间",
      "生日奖金",
      "社区回复",
      "直播间聊天",
      "红包分享",
      "VIP客服专线",
      "月度充值奖金",
      "免费游戏积分",
      "优先锦标赛",
      "专属成就",
      "个人账户经理",
      "周度充值奖金",
      "专属游戏访问",
      "VIP活动邀请",
      "免费酒店住宿",
      "24/7专属支持",
      "每日充值奖金",
      "专属锦标赛",
      "豪华礼品配送",
      "机场接送服务",
      "赌场接待服务",
      "个人VIP经理",
      "无限充值奖金",
      "专属游戏开发建议",
      "豪华旅行套餐",
      "私人游戏会话",
      "名人见面会",
      "全包VIP体验",
      "定制游戏开发",
      "私人飞机服务",
      "豪华别墅住宿",
      "专属投资机会",
      "平台所有权福利"
    ],
    locked_privileges: []
  }
];

// 生成所有VIP等级数据
export const vipLevels: VipLevel[] = vipTiers.flatMap(tier => {
  const levels: VipLevel[] = [];
  for (let level = tier.tier_levels[0]; level <= tier.tier_levels[1]; level++) {
    levels.push({
      level,
      name: tier.tier_name,
      tier: tier.tier_name,
      requiredAmount: level * 1000, // 每级1000基础金额
      color: tier.color,
      icon: tier.icon,
      cashback_rate: tier.base_benefits.cashback_rate,
      deposit_back: tier.base_benefits.deposit_back,
      level_up_reward: tier.base_benefits.level_up_reward,
      gift_package: tier.base_benefits.gift_package,
      philippine_benefits: tier.philippine_specific_benefits,
      achievement: tier.achievement,
      experience_needed: level * 1000,
      gift_package_count: level
    });
  }
  return levels;
});

// 工具函数
export const getVipTier = (level: number): VipTier | null => {
  return vipTiers.find(tier => 
    level >= tier.tier_levels[0] && level <= tier.tier_levels[1]
  ) || null;
};

export const getVipLevel = (amount: number): VipLevel => {
  const level = Math.floor(amount / 1000) + 1;
  return vipLevels.find(l => l.level === level) || vipLevels[0];
};

export const getNextLevel = (currentLevel: number): VipLevel | null => {
  const nextLevel = vipLevels.find(l => l.level === currentLevel + 1);
  return nextLevel || null;
};

// 兼容旧版本的benefitsData
export const benefitsData = vipLevels.slice(0, 5); // 只显示前5个等级用于兼容
