'use client';
import { CheckCircle, Circle } from 'lucide-react';
import clsx from 'clsx';

interface Task {
  id: string;
  title: string;
  progress: number;  // 0–1
  rewardXP: number;
}

const mockTasks: Task[] = [
  { id:'login',       title:'Daily login',           progress:1,   rewardXP:10 },
  { id:'bet-500',     title:'Bet ₱500 in slots',     progress:0.3, rewardXP:30 },
  { id:'sports-1000', title:'Bet ₱1k in sports',     progress:0,   rewardXP:40 },
];

export default function MissionCarousel() {
  return (
    <section className="mt-6">
      <h3 className="px-4 text-lg font-semibold text-white">Daily Missions</h3>
      <div className="px-4 mt-3 flex gap-3 overflow-x-auto scrollbar-hide">
        {mockTasks.map(task => (
          <div
            key={task.id}
            className="w-[200px] flex-shrink-0 rounded-2xl bg-white/10 backdrop-blur p-4"
          >
            <div className="flex items-center gap-2">
              {task.progress === 1 ? (
                <CheckCircle className="h-5 w-5 text-green-400" />
              ) : (
                <Circle className="h-5 w-5 text-purple-300" />
              )}
              <p className="text-sm text-white">{task.title}</p>
            </div>

            {/* 进度条 */}
            <div className="h-1.5 w-full bg-purple-900 rounded-full mt-3 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-fuchsia-500"
                style={{ width: `${task.progress * 100}%` }}
              />
            </div>

            <p className="mt-2 text-xs text-purple-200">
              Reward&nbsp;<span className="font-semibold">{task.rewardXP} XP</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
