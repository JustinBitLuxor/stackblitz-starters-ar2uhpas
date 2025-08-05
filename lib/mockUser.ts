import type { TierKey } from './vipConfig';

export const mockAuth = { isLoggedIn: true }

export const currentUser = {
  xp          : 12_880,     // 调整到更接近截图2的数值
  currentTier : 'Gold' as TierKey,
  joinedVip   : true,
  avatar      : '/avatar/default.png',
  nickname    : 'kingphLX04Q6',
};
