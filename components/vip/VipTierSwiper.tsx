'use client';
import { vipTiers } from '@/config/vipTiersConfig';
import VipBadge from './VipBadge';
import clsx from 'clsx';

interface Props {
  currentXP: number;
}

export default function VipTierSwiper({ currentXP }: Props) {
  return (
    <section className="py-4">
      <h2 className="px-4 text-lg font-semibold text-white">VIP Tiers</h2>

      <div
        className="mt-3 flex gap-3 overflow-x-auto px-4 scroll-snap-x snap-mandatory scrollbar-hide"
      >
        {vipTiers.map(tier => {
          const isCurrent = currentXP >= tier.minXP && (tier.maxXP === null || currentXP <= tier.maxXP);
          const progress =
            tier.maxXP === null
              ? 1
              : Math.min(1, (currentXP - tier.minXP) / (tier.maxXP - tier.minXP));

          return (
            <div
              key={tier.level}
              className="snap-start flex-shrink-0 w-[160px] rounded-2xl bg-white/10 backdrop-blur-md p-4 text-center shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]"
            >
              <VipBadge level={tier.level} size={48} className="mx-auto" />
              <p className="mt-2 font-semibold text-[15px] text-purple-100">{tier.level}</p>
              <p className="text-xs text-purple-200">
                {tier.maxXP ? `${tier.minXP.toLocaleString()}–${tier.maxXP.toLocaleString()} XP` : `${tier.minXP.toLocaleString()}+ XP`}
              </p>

              {/* 进度条 */}
              <div className="mt-3 h-2 w-full bg-purple-900 rounded-full overflow-hidden">
                <div
                  className={clsx(
                    'h-full bg-gradient-to-r from-purple-500 to-fuchsia-500 transition-all',
                    !isCurrent && 'opacity-20'
                  )}
                  style={{ width: `${isCurrent ? progress * 100 : 100}%` }}
                />
              </div>

              {/* 返水展示 */}
              <p className="mt-2 text-[11px] text-purple-200 leading-tight">
                Slots&nbsp;<strong>{tier.cashback.slots.toFixed(2)}%</strong><br/>
                Table&nbsp;<strong>{tier.cashback.table.toFixed(2)}%</strong>
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
