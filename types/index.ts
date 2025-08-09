// types/index.ts
// 导出标准化的 Game 类型
export * from './game';

// Export VIP types
export * from './vip';

// Export Auth types
export * from './auth';

// 保留旧的 Game 接口用于兼容性（标记为废弃）
/** @deprecated 使用 types/game.ts 中的 Game 接口 */
export interface LegacyGameInterface {
    id: string;
    name: string;
    cover: string;
    providerLogo: string;
    providerName: string;
    category: string;
    subCategory?: string;
}
  