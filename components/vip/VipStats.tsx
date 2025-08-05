'use client';
import { Coins, TrendingUp, ShieldCheck } from 'lucide-react';

interface Props {
  totalRewards: number;    // 现金
  totalBet: number;        // 累计有效投注
  currentLevel: string;
}

export default function VipStats({ totalRewards, totalBet, currentLevel }: Props) {
  const stats = [
    { icon: Coins, label: 'Rewards', val: `₱${totalRewards.toLocaleString()}` },
    { icon: TrendingUp, label: 'Volume', val: `₱${totalBet.toLocaleString()}` },
    { icon: ShieldCheck, label: 'Level', val: currentLevel },
  ];

  return (
    <section className="grid grid-cols-3 gap-2 px-4 mt-4">
      {stats.map(s => (
        <div key={s.label} className="rounded-xl bg-white/10 p-3 text-center backdrop-blur-md">
          <s.icon className="mx-auto h-5 w-5 text-purple-200" />
          <p className="mt-1 text-[11px] text-purple-300">{s.label}</p>
          <p className="text-sm font-semibold text-white">{s.val}</p>
        </div>
      ))}
    </section>
  );
}
