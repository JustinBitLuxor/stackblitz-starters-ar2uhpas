import {
  Trophy, Medal, Gem, Diamond, Crown, Shield,
} from 'lucide-react'

export type TierKey = 'Bronze'|'Silver'|'Gold'|'Platinum'|'Diamond'|'Royal'|'King';

export interface Tier {
  name: TierKey;
  xpRequired: number;        // 升到此大等级所需 XP（下界）
  levelBonus: number;        // 升级时现金奖励
  cashback: { 
    slots: number; 
    perya: number; 
    live: number; 
    bingo: number; 
    poker: number; 
    arcade: number; 
    fishing: number; 
  };
  chestRare: number;         // 稀有箱掉落概率 (1/N)
  weeklyLossRank: boolean;   // 是否可参加周亏损榜
}

// 便于调试：随机经验值（刷新浏览器可看到不同进度）
export const mockXP = Math.floor(Math.random()*80000)+5000;

export const vipTiers: Tier[] = [
  {
    name:'Bronze',   
    xpRequired:0,      
    levelBonus:0,      
    cashback:{slots:0.20, perya:0.20, live:0.15, bingo:0.20, poker:0.10, arcade:0.20, fishing:0.25},
    chestRare:0,
    weeklyLossRank:false,
  },
  {
    name:'Silver',   
    xpRequired:2_000,  
    levelBonus:150,    
    cashback:{slots:0.40, perya:0.35, live:0.30, bingo:0.35, poker:0.15, arcade:0.35, fishing:0.45},
    chestRare:1/150,
    weeklyLossRank:false,
  },
  {
    name:'Gold',     
    xpRequired:10_000, 
    levelBonus:600,    
    cashback:{slots:0.60, perya:0.55, live:0.45, bingo:0.50, poker:0.20, arcade:0.55, fishing:0.70},
    chestRare:1/120,
    weeklyLossRank:false,
  },
  {
    name:'Platinum', 
    xpRequired:50_000, 
    levelBonus:2_500,  
    cashback:{slots:0.80, perya:0.75, live:0.55, bingo:0.65, poker:0.25, arcade:0.70, fishing:0.90},
    chestRare:1/100,
    weeklyLossRank:true,
  },
  {
    name:'Diamond',  
    xpRequired:200_000, 
    levelBonus:6_000,  
    cashback:{slots:1.00, perya:0.95, live:0.70, bingo:0.80, poker:0.30, arcade:0.85, fishing:1.10},
    chestRare:1/80,
    weeklyLossRank:true,
  },
  {
    name:'Royal',    
    xpRequired:600_000,
    levelBonus:20_000, 
    cashback:{slots:1.10, perya:1.05, live:0.85, bingo:0.90, poker:0.35, arcade:0.95, fishing:1.25},
    chestRare:1/60,
    weeklyLossRank:true,
  },
  {
    name:'King',     
    xpRequired:1_500_000,
    levelBonus:60_000, 
    cashback:{slots:1.20, perya:1.15, live:1.00, bingo:1.00, poker:0.50, arcade:1.05, fishing:1.40},
    chestRare:1/40,
    weeklyLossRank:true,
  },
];

/* 颜色 & 图标（给 TierRail 用） */
export const colorMap:Record<TierKey,string>={
  Bronze:'bg-amber-600',
  Silver:'bg-gray-400',
  Gold  :'bg-yellow-500',
  Platinum:'bg-blue-500',
  Diamond :'bg-blue-600',
  Royal   :'bg-indigo-600',
  King    :'bg-[#B98CFF]',
};

/* 基础特权列表 (Perks) */
export const perksBase = [
  { icon: '🎂', title: 'Birthday Gift',        desc: 'Cash or free spins' },
  { icon: '⏱', title: 'Priority Withdrawal',  desc: '< 30 min manual'   },
  { icon: '👑', title: 'Personal Manager',     desc: '24 / 7 Telegram'   },
]
