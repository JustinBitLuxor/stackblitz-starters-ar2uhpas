export type GameCategory = 'slots' | 'table' | 'sports';

export interface VipTier {
  level: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'Royal' | 'King';
  minXP: number;
  maxXP: number | null;
  cashback: Record<GameCategory, number>;
  upgradeCash: number;
  chestRareRate: number;
  weeklyLossRanking: boolean;
}

export const vipTiers: VipTier[] = [
  { level:'Bronze',   minXP:0,     maxXP:1_999,   cashback:{slots:0.2, table:0.15, sports:0.1},  upgradeCash:0,     chestRareRate:0,       weeklyLossRanking:false },
  { level:'Silver',   minXP:2_000, maxXP:9_999,   cashback:{slots:0.4, table:0.3,  sports:0.2},  upgradeCash:150,   chestRareRate:1/150,   weeklyLossRanking:false },
  { level:'Gold',     minXP:10_000,maxXP:49_999,  cashback:{slots:0.6, table:0.45, sports:0.25}, upgradeCash:600,   chestRareRate:1/120,   weeklyLossRanking:false },
  { level:'Platinum', minXP:50_000,maxXP:199_999, cashback:{slots:0.8, table:0.55, sports:0.3},  upgradeCash:2_500, chestRareRate:1/100,   weeklyLossRanking:true  },
  { level:'Diamond',  minXP:200_000,maxXP:599_999,cashback:{slots:1.0, table:0.7,  sports:0.35}, upgradeCash:6_000, chestRareRate:1/80,    weeklyLossRanking:true  },
  { level:'Royal',    minXP:600_000,maxXP:1_499_999,cashback:{slots:1.1, table:0.85,sports:0.4}, upgradeCash:20_000,chestRareRate:1/60,    weeklyLossRanking:true  },
  { level:'King',     minXP:1_500_000,maxXP:null, cashback:{slots:1.2, table:1.0,  sports:0.5},  upgradeCash:60_000,chestRareRate:1/40,    weeklyLossRanking:true  },
];
