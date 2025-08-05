// /types/game.d.ts

export interface Game {
    id: number;
    title: string;
    providerName: string;
    image: string;
    category: 'popular' | 'live-casino' | 'slots';
  }
  