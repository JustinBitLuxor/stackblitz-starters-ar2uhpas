'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

const items = [
  { q: 'How do I join the VIP Club?', a:'Simply start playing with real money – you will earn XP automatically and unlock Bronze tier.'},
  { q: 'What benefits do I get?',     a:'Higher cashback rates, upgrade cash bonuses, mystery chests and a personal account manager.'},
  { q: 'How do I keep my level?',     a:'Earn at least 60% of the required XP within 30 days to maintain your tier.'},
];

export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="px-4 mt-8">
      <h3 className="text-lg font-semibold text-white mb-3">FAQ</h3>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="mb-2 rounded-xl bg-white/10 backdrop-blur">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between px-4 py-3 text-sm text-white"
            >
              {it.q}
              <ChevronDown
                className={clsx('h-4 w-4 transition-transform', isOpen && 'rotate-180')}
              />
            </button>
            {isOpen && (
              <p className="px-4 pb-4 text-xs text-purple-200">{it.a}</p>
            )}
          </div>
        );
      })}
    </section>
  );
}
