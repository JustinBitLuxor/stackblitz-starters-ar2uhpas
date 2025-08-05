// types/index.ts
export interface Game {
    id: string;
    name: string;
    cover: string;
    providerLogo: string;
    providerName: string;
    category: string;
    subCategory?: string;
}

// Export VIP types
export * from './vip';
  