'use client'
import { TierKey, vipTiers, colorMap } from '@/lib/vipConfig'
import { useEffect, useRef } from 'react'
import {
  Trophy, Medal, Gem, Diamond, Crown, Shield,
} from 'lucide-react'

export function TierRail(
  { tier, onChange }: { tier: TierKey, onChange: (t: TierKey) => void }) {

  const rail = useRef<HTMLDivElement>(null)

  /* 自动把当前等级滚到中间 */
  useEffect(() => {
    const el = rail.current?.querySelector(`[data-tier="${tier}"]`) as HTMLDivElement
    if (el && rail.current) {
      rail.current.scrollTo({
        left: el.offsetLeft - rail.current.clientWidth / 2 + el.clientWidth / 2,
        behavior: 'smooth',
      })
    }
  }, [tier])

  const iconMap: Record<TierKey, React.ReactElement> = {
    Bronze: <Trophy className="w-5 h-5" />,
    Silver: <Medal className="w-5 h-5" />,
    Gold: <span className="font-bold text-[14px]">G</span>,
    Platinum: <Diamond className="w-5 h-5" />,
    Diamond: <Gem className="w-5 h-5" />,
    Royal: <Crown className="w-5 h-5" />,
    King: <Shield className="w-5 h-5" />,
  }

  return (
    <div ref={rail}
      className="flex gap-4 pl-1 pr-4 overflow-x-auto snap-x snap-mandatory
                 pb-2 scrollbar-hide">
      {vipTiers.map(t => {
        const active = t.name === tier
        return (
          <button key={t.name}
            data-tier={t.name}
            onClick={() => onChange(t.name)}
            className={`
              flex-shrink-0 snap-center flex flex-col items-center
              transition-all duration-300
              ${active ? 'scale-125 ring-2 ring-purple-400/60'
                       : 'opacity-60 hover:opacity-80'}
            `}>
            <div className={`
              w-14 h-14 rounded-full flex items-center justify-center
              text-white text-sm shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] ${active ? 'bg-white text-gray-900 ring-4 ring-purple-500'
                                                  : colorMap[t.name]}`}>
              {iconMap[t.name]}
            </div>
            <span className="text-[11px] mt-2 text-gray-600 font-medium">{t.name}</span>
          </button>)
      })}
    </div>
  )
} 