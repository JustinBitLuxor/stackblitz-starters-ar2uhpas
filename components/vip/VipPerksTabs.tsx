'use client';
import { useState } from 'react';
import { vipTiers } from '@/config/vipTiersConfig';

interface Props {
  currentTier: typeof vipTiers[number]['level'];
}

export default function VipPerksTabs({ currentTier }: Props) {
  const tabList = ['Rewards', 'Perks'] as const;
  const [tab, setTab] = useState<(typeof tabList)[number]>('Rewards');

  const perks = {
    Rewards: [
      'Weekly cashback',
      'Upgrade cash bonus',
      'Mystery chests',
    ],
    Perks: [
      'Personal account manager',
      'Withdrawal priority',
      'Exclusive tournaments',
    ],
  };

  return (
    <section className="mt-6 px-4">
      <div className="flex gap-4 mb-3">
        {tabList.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2 rounded-full text-sm font-medium ${
              tab === t ? 'bg-purple-600 text-white' : 'bg-white/10 text-purple-200'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <ul className="space-y-2 text-sm text-purple-100">
        {perks[tab].map(item => (
          <li key={item} className="bg-white/5 rounded-lg px-3 py-2">{item}</li>
        ))}
      </ul>
    </section>
  );
}
