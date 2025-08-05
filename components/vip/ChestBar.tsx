'use client';
import clsx from 'clsx';
import { Gift } from 'lucide-react';      

interface Props {
  currentXP: number;
  nextChestXP: number;  // 触发点
}

export default function ChestBar({ currentXP, nextChestXP }: Props) {
  const progress = Math.min(1, currentXP / nextChestXP);

  return (
    <section className="px-4 mt-6">
      <div className="rounded-2xl bg-white/10 backdrop-blur p-4">
        <div className="flex items-center gap-2 mb-2">
          <Gift className="h-5 w-5 text-yellow-400" />
          <span className="text-sm text-white">Mystery Chest</span>
        </div>

        <div className="h-2 w-full bg-purple-900 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all"
            style={{ width: `${progress * 100}%` }}
          />
        </div>

        <p className="mt-1 text-xs text-purple-200">
          {nextChestXP - currentXP} XP left to open!
        </p>
      </div>
    </section>
  );
}
