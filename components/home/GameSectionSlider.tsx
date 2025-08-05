'use client';

import { Game } from '@/types/game';
import GameCard from '@/components/games/GameCard';
import Link from 'next/link';

interface GameSectionSliderProps {
  title: string;
  games: Game[];
  link?: string;
}

export default function GameSectionSlider({ title, games, link }: GameSectionSliderProps) {
  return (
    <section className="pt-6 pb-3 px-4">
      {/* 标题和可选的 "See all" 链接 */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-bold text-[#232A36]">{title}</h2>
        {link && (
          <Link href={link} className="text-sm text-[#A259FF] hover:text-[#7C3AED] transition font-medium">
            See all &gt;
          </Link>
        )}
      </div>

      {/* 横滑游戏卡片 */}
      <div
        className="flex overflow-x-auto hide-scrollbar snap-x snap-mandatory -mx-1"
        style={{
          scrollPaddingLeft: '16px',
          scrollPaddingRight: '16px',
          WebkitOverflowScrolling: 'touch',
          overscrollBehaviorX: 'contain',
        }}
      >
        <div className="shrink-0 w-4" aria-hidden="true" />
        {games.map((game) => (
          <Link
            key={game.id}
            href={`/game/${game.id}`}
            className="w-[calc((100vw-32px-24px)/3.2)] shrink-0 snap-start aspect-[3/4] rounded-xl overflow-hidden mr-2 cursor-pointer"
          >
            <GameCard game={game} showMeta />
          </Link>
        ))}
        <div className="shrink-0 w-4" aria-hidden="true" />
      </div>

      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
