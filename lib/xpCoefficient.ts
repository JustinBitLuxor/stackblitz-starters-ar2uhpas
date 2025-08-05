// XP 获得系数（1 XP 需投注金额₱）
export const xpCoefficient = {
  slots: 5,      // 高RTP，但可控；主要留存驱动
  perya: 4,      // 极高方差，投注额小，激励强
  live: 6,       // 对冲可能；XP系数调高
  bingo: 5,      // 中RTP，社交属性
  poker: 8,      // 对冲 & 边池拆分风险
  arcade: 4,     // 微型高频，高娱乐性
  fishing: 5,    // 高方差、视觉驱动
} as const

// 后端算法：xpEarned = floor( wager / xpCoeff[category] )
export function calculateXP(wager: number, category: keyof typeof xpCoefficient): number {
  return Math.floor(wager / xpCoefficient[category])
} 