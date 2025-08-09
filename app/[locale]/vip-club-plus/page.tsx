'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import {
  Trophy, Crown, Gem, Diamond, Shield,
  ChevronRight, Gift, Wallet, Zap, Users,
} from 'lucide-react'

import { mockAuth, currentUser } from '@/lib/mockUser'
import { vipTiers, TierKey, perksBase } from '@/lib/vipConfig'
import { TierRail } from '@/components/TierRail'
import { Card } from '@/components/ui'

export default function VipClub() {
  const router = useRouter()

  /* ─────────── 未登录落地页 ─────────── */
  if (!mockAuth.isLoggedIn) return <GuestLanding router={router} />

  /* ─────────── 已登录 计算 & 状态 ─────────── */
  const tierIdx = vipTiers.findIndex(
    (t, i) => currentUser.xp < (vipTiers[i + 1]?.xpRequired ?? Infinity))
  const tier  = vipTiers[tierIdx]
  const next  = vipTiers[tierIdx + 1]
  const pct   = Math.min(100,
    Math.round((currentUser.xp - tier.xpRequired) /
      ((next?.xpRequired ?? currentUser.xp) - tier.xpRequired) * 100))

  const [tab, setTab] = useState<'Rewards' | 'Perks'>('Rewards')
  const [uiTier, setUiTier] = useState<TierKey>(tier.name)
  const [chestClaimed, setChestClaimed] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50">
      {/* === Banner ==================================================== */}
      <header className="
        relative text-white rounded-b-[36px] overflow-hidden
        px-safe px-6 py-12
        bg-[linear-gradient(135deg,#7b37ff_0%,#ff6300_100%)]">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Trophy className="w-8 h-8 text-yellow-300" />
          VIP Club
        </h1>
        <p className="text-sm mt-1 opacity-90">
          Unlock exclusive rewards and perks
        </p>

        {/* 个人头像 */}
        <button onClick={() => router.push('/account')}
          className="absolute right-4 top-4 w-10 h-10 rounded-full overflow-hidden ring-2 ring-white">
          <Image src="/avatar/default.png" alt="" fill />
        </button>
      </header>

      {/* === 主体 ====================================================== */}
      <main className="-mt-[26px] px-5 pb-28">
        <h2 className="text-xl font-bold mt-8 mb-4">VIP Overview</h2>

        <TierRail tier={uiTier} onChange={setUiTier} />

        <ProgressBar pct={pct} next={next} />

        {/* tab 切换 */}
        <div className="grid grid-cols-2 rounded-full bg-gray-100 h-11
                        overflow-hidden mt-6 mb-5">
          {(['Rewards', 'Perks'] as const).map(x =>
            <button key={x} onClick={() => setTab(x)}
              className={`font-semibold text-sm flex items-center justify-center
                         transition-colors
                         ${tab === x ? 'bg-white text-purple-600 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]'
                                      : 'text-gray-500'}`}>
              {x}
            </button>)}
        </div>

        {tab === 'Rewards'
          ? <Rewards tier={tier} next={next} pct={pct}
              chestClaimed={chestClaimed} setClaim={setChestClaimed} />
          : <Perks tier={uiTier} />}

        <CTA />
      </main>
    </div>
  )
}

/* --------------------------------------------------------------- */
/* 组件：未登录落地、进度条、Rewards、Perks、CTA 省略了              */
/* 都已在 repo 完整给出 ↓                                          */
/* --------------------------------------------------------------- */

function GuestLanding({ router }: { router: any }) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="
        bg-[linear-gradient(135deg,#7b37ff_0%,#ff6300_100%)]
        text-white px-6 py-14 rounded-b-[32px] flex flex-col items-center">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Trophy className="w-8 h-8 text-yellow-300" />VIP Club
        </h1>
        <p className="text-center mt-2 opacity-90 max-w-[260px]">
          Join now to unlock exclusive cashback, level-up bonuses & more perks!
        </p>
        <button onClick={() => router.push(`/${locale}/auth`)}
          className="mt-8 w-[190px] h-[54px] rounded-[14px]
                     bg-gradient-to-b from-orange-400 to-orange-600
                     font-semibold shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
          Sign-up & Get ₱7 888
        </button>
      </header>

      <section className="px-6 pt-10 space-y-6 grow">
        <Pitch icon={<Wallet className="w-5 h-5" />}
               title="Daily Cashback" desc="Up to 1.8 % on slots & live" />
        <Pitch icon={<Gift className="w-5 h-5" />}
               title="Level-Up Bonus" desc="₱150 – ₱30 000 instant cash" />
        <Pitch icon={<Users className="w-5 h-5" />}
               title="Personal Manager" desc="24 / 7 Telegram support" />
      </section>

      <button onClick={() => router.push('/auth')}
        className="m-6 h-[52px] rounded-[14px] bg-purple-600
                   text-white font-semibold shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
        Join VIP Club
      </button>
    </div>
  )
}

function Pitch({ icon, title, desc }: any) {
  return (
    <div className="flex gap-4">
      <div className="w-11 h-11 rounded-[14px] bg-purple-100
                      text-purple-600 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <p className="font-medium text-gray-900">{title}</p>
        <p className="text-[13px] text-gray-600">{desc}</p>
      </div>
    </div>
  )
}

/* ========== 进度条组件 ========== */
function ProgressBar({ pct, next }: { pct: number, next: any }) {
  return (
    <>
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-purple-500 to-fuchsia-500 rounded-full"
          style={{ width: `${pct}%` }} />
      </div>
      <p className="text-center text-[13px] text-gray-500 mt-1">
        {next ? `Unlocks on ${next.xpRequired.toLocaleString()} XP` : 'Max tier'}
      </p>
    </>
  )
}

/* ========== Rewards 面板 ========== */
function Rewards({ tier, next, pct, chestClaimed, setClaim }: {
  tier: any, next: any, pct: number, chestClaimed: boolean, setClaim: (b: boolean) => void
}) {
  // 使用更吸引人的数据范围，匹配截图2
  const cashbackRange = "0.50 – 1.50 %"
  
  // 使用emoji图标，匹配截图2的视觉效果
  const emojiIcons = ['🍀', '💜', '%', '😊', '👤', '📞']

  return (
    <section className="space-y-5">
      {/* Cashback */}
      <Card>
        <div className="flex justify-between mb-2">
          <p className="font-semibold">Daily Cashback</p>
          <p className="font-bold text-purple-600">{cashbackRange}</p>
        </div>
        <div className="flex gap-1">
          {emojiIcons.map((emoji, index) => (
            <span key={index} className="w-7 h-7 rounded-full bg-purple-100 flex items-center justify-center text-[13px]">
              {emoji}
            </span>
          ))}
        </div>
        <p className="text-xs text-gray-600 mt-1">Next: Congrats!</p>
      </Card>

      {/* 双列 */}
      <div className="grid grid-cols-2 gap-4">
        {/* Level-up */}
        <Card>
          <p className="font-semibold mb-1">Level-Up Bonus</p>
          <p className="text-lg font-bold text-purple-600">
            +₱{next ? next.levelBonus.toLocaleString() : 0}
          </p>
          <p className="text-sm text-gray-600 mb-2">Next: Congrats</p>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-1">
            <div className="h-full rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500" style={{ width: `${pct}%` }} />
          </div>
          <p className="text-sm text-gray-600">{next ? `${(next.xpRequired - currentUser.xp).toLocaleString()} XP to go` : 'Maxed'}</p>
        </Card>

        {/* Chest */}
        <Card className="flex flex-col items-center justify-between">
          <div className="w-16 h-16 bg-yellow-400 rounded-lg flex items-center justify-center">
            <Gift className="w-8 h-8 text-white" />
          </div>
          <div className="text-center">
            <p className="font-semibold text-gray-900">Mission Chest</p>
            <p className="text-sm text-gray-600">{chestClaimed ? 'Claimed' : 'Complete missions'}</p>
          </div>
          {!chestClaimed &&
            <button onClick={() => setClaim(true)}
              className="px-4 py-[6px] mt-1 rounded-full text-xs font-semibold bg-gradient-to-r from-yellow-400 to-orange-500 text-white">
              Claim
            </button>}
        </Card>
      </div>
    </section>
  )
}

/* ========== Perks 面板 ========== */
function Perks({ tier }: { tier: TierKey }) {
  const extra = tier === 'Royal' || tier === 'King' ? [
    { icon: '✈️', title: 'Exclusive Trips', desc: 'VIP offline events' },
  ] : []

  return (
    <section className="space-y-3">
      {[...perksBase, ...extra].map(p => (
        <Card key={p.title} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center text-lg">
            {p.icon}
          </div>
          <div>
            <p className="font-medium text-gray-900">{p.title}</p>
            <p className="text-xs text-gray-600">{p.desc}</p>
          </div>
        </Card>
      ))}
    </section>
  )
}

/* ========== CTA ========== */
function CTA() {
  const router = useRouter()
  return (
    <div className="card mt-10 p-6">
      <p className="text-center font-medium text-gray-800 mb-4">Ready to unlock VIP perks?</p>
      <div className="grid grid-cols-2 gap-3">
        <button onClick={() => router.push('/help#vip')}
          className="h-[46px] rounded-xl border border-gray-300 bg-white text-gray-700 font-medium">
          How do I join?
        </button>
        <button onClick={() => router.push('/vip/benefits')}
          className="btn-cta h-[46px] rounded-xl font-medium">
          View Rewards
        </button>
      </div>
      <button onClick={() => router.push('/faq#vip')}
        className="flex items-center justify-center gap-1 text-sm text-gray-600 mt-4">
        What perks do I get?
        <span className="inline-block rotate-90">›</span>
      </button>
    </div>
  )
}
