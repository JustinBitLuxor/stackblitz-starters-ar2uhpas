'use client';

import { useVipContext } from '@/contexts/VipContext';

// 为了向后兼容，我们重新导出 Context 的 hook
export const useVip = useVipContext; 