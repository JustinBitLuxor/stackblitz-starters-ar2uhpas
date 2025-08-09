// setup-rewards.mjs
// 一次性生成 Rewards 全套文件（i18n + 组件 + 动画 + Mock + 图标）
// 运行：node setup-rewards.mjs

import { writeFileSync, mkdirSync, existsSync } from "fs";
import { dirname, join } from "path";

function write(file, content) {
  const full = join(process.cwd(), file);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content.trimStart() + "\n", "utf-8");
  console.log("✓", file);
}

/* -----------------------------
   0) Tailwind v4 必要文件补齐
--------------------------------*/
if (!existsSync(join(process.cwd(), "postcss.config.js"))) {
  write(
    "postcss.config.js",
    `
module.exports = { plugins: { '@tailwindcss/postcss': {} } };
`
  );
}
write(
  "app/globals.css",
  `
@import "tailwindcss";

*{box-sizing:border-box}
body{margin:0}

/* 扫光动画 */
@keyframes sweep-twice{0%,20%,50%,70%,100%{background-position:200% 0}10%,60%{background-position:-200% 0}}
.animate-sweep-twice{animation:sweep-twice 2s ease-in-out forwards}
`
);

/* -----------------------------
   1) i18n 多语言（en/tl/zh）+ 中间件
--------------------------------*/
write(
  "i18n/config.ts",
  `
export const locales = ['en', 'tl', 'zh'] as const;
export type Locale = typeof locales[number];
export const defaultLocale: Locale = 'en';
`
);

write(
  "middleware.ts",
  `
import createMiddleware from 'next-intl/middleware';
import {locales, defaultLocale} from './i18n/config';

export default createMiddleware({ locales, defaultLocale });
export const config = { matcher: ['/', '/(en|tl|zh)/:path*'] };
`
);

write(
  "messages/en.json",
  `
{
  "rewards.title": "Total Rewards Earned",
  "rewards.withdraw": "Withdraw",
  "rewards.tabs.daily": "Daily",
  "rewards.tabs.weekly": "Weekly",
  "rewards.tabs.event": "Event",
  "rewards.claimAll": "Claim All",
  "rewards.cashback": "Cashback",
  "rewards.today": "Today",
  "rewards.thisWeek": "This week",
  "rewards.referTitle": "Refer & Earn",
  "rewards.referDesc": "Invite friends and both of you get rewards.",
  "rewards.inviteNow": "Invite Now",
  "rewards.copyLink": "Copy Link",
  "rewards.noMissions": "No missions.",
  "rewards.eventEnds": "Ends in",
  "rewards.retry": "Retry",
  "rewards.inProgress": "IN PROGRESS",
  "rewards.start": "START",
  "rewards.claim": "CLAIM",
  "rewards.completed": "COMPLETED"
}
`
);
write(
  "messages/tl.json",
  `
{
  "rewards.title": "Kabuuang Napanalunang Gantimpala",
  "rewards.withdraw": "Mag-withdraw",
  "rewards.tabs.daily": "Araw-araw",
  "rewards.tabs.weekly": "Lingguhan",
  "rewards.tabs.event": "Kaganapan",
  "rewards.claimAll": "Kunin Lahat",
  "rewards.cashback": "Cashback",
  "rewards.today": "Ngayon",
  "rewards.thisWeek": "Ngayong linggo",
  "rewards.referTitle": "Mag-imbita at Kumita",
  "rewards.referDesc": "Mag-imbita ng kaibigan at pareho kayong may reward.",
  "rewards.inviteNow": "Mag-imbita Ngayon",
  "rewards.copyLink": "Kopyahin ang Link",
  "rewards.noMissions": "Walang misyon.",
  "rewards.eventEnds": "Matatapos sa",
  "rewards.retry": "Subukang muli",
  "rewards.inProgress": "ISINASAGAWA",
  "rewards.start": "SIMULAN",
  "rewards.claim": "KUNIN",
  "rewards.completed": "TAPOS NA"
}
`
);
write(
  "messages/zh.json",
  `
{
  "rewards.title": "累计奖励",
  "rewards.withdraw": "提现",
  "rewards.tabs.daily": "每日",
  "rewards.tabs.weekly": "每周",
  "rewards.tabs.event": "活动",
  "rewards.claimAll": "一键领取",
  "rewards.cashback": "返水",
  "rewards.today": "今日",
  "rewards.thisWeek": "本周",
  "rewards.referTitle": "邀请有礼",
  "rewards.referDesc": "邀请好友，你我都有奖励。",
  "rewards.inviteNow": "立即邀请",
  "rewards.copyLink": "复制链接",
  "rewards.noMissions": "暂无任务",
  "rewards.eventEnds": "结束于",
  "rewards.retry": "重试",
  "rewards.inProgress": "进行中",
  "rewards.start": "开始",
  "rewards.claim": "领取",
  "rewards.completed": "已完成"
}
`
);

/* -----------------------------
   2) App Router: 布局 + Rewards 页面
--------------------------------*/
write(
  "app/[locale]/layout.tsx",
  `
import { NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';
import { ReactNode } from 'react';
import { getMessages } from 'next-intl/server';
import LanguageSwitcher from '@/components/i18n/LanguageSwitcher';
import '../globals.css';

export default async function LocaleLayout({
  children, params: { locale }
}:{ children: ReactNode; params: { locale: string } }) {
  const messages = await getMessages();
  if (!messages) notFound();
  return (
    <html lang={locale} className="">
      <body className="bg-gray-50 dark:bg-gray-950">
        <NextIntlClientProvider messages={messages}>
          <div className="mx-auto w-full max-w-[480px] px-3 pt-3">
            <div className="flex justify-end"><LanguageSwitcher /></div>
          </div>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
`
);
write(
  "app/[locale]/rewards/page.tsx",
  `
import RewardsPage from '@/components/rewards/RewardsPage';
export default function Page(){ return <RewardsPage />; }
`
);

/* -----------------------------
   3) 语言切换器
--------------------------------*/
write(
  "components/i18n/LanguageSwitcher.tsx",
  `
'use client';
import {usePathname, useRouter} from 'next/navigation';
import {useLocale} from 'next-intl';
import { locales } from '@/i18n/config';

export default function LanguageSwitcher(){
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const switchTo = (next:string)=>{
    if(!pathname) return;
    const segs = pathname.split('/'); segs[1]=next; router.replace(segs.join('/'));
    try{ localStorage.setItem('locale', next); }catch{}
  };
  return (
    <div className="flex items-center gap-1 rounded-full bg-gray-100 px-1 py-1 text-xs dark:bg-gray-800/80 dark:ring-1 dark:ring-white/10">
      {locales.map(code => (
        <button key={code} onClick={()=>switchTo(code)}
          className={\`rounded-full px-2 py-1 \${locale===code?'bg-white text-gray-900 dark:bg-gray-700 dark:text-white':'text-gray-600 dark:text-gray-300'}\`}>
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
`
);

/* -----------------------------
   4) 类型 & Mock & API 接口层
--------------------------------*/
write(
  "types/rewards.ts",
  `
export type MissionStatus = 'start' | 'in_progress' | 'claim' | 'completed';
export type MissionType   = 'daily' | 'weekly' | 'event';

export interface Mission {
  id: string;
  type: MissionType;
  title: string;
  desc?: string;
  rewardLabel: string;
  progress: number;
  target: number;
  status: MissionStatus;
  icon?: string;
  multiplier?: number;
  expiresAt?: string;
}

export interface CashbackMeta {
  dailyAmount: number;
  weeklyAmount: number;
  rates: { label: string; rate: number }[];
}
`
);

write(
  "mock/missions.ts",
  `
import type { Mission, CashbackMeta } from '@/types/rewards';
import dayjs from 'dayjs';

export const mockMissions: Mission[] = [
  { id:'d-1', type:'daily',  title:'Log in', rewardLabel:'₱50', progress:1, target:1, status:'claim', icon:'login' },
  { id:'d-2', type:'daily',  title:'Wager ₱5,000 on Slots', rewardLabel:'₱150', progress:3500, target:5000, status:'in_progress', icon:'slots' },
  { id:'d-3', type:'daily',  title:'Play Sweet Bonanza', rewardLabel:'10 Free Spins', progress:0, target:50, status:'start', icon:'free-spins' },

  { id:'w-1', type:'weekly', title:'Complete 5 daily missions', rewardLabel:'Chest', progress:2, target:5, status:'in_progress', icon:'chest' },
  { id:'w-2', type:'weekly', title:'Weekly wager ₱25,000', rewardLabel:'₱500', progress:12000, target:25000, status:'in_progress', icon:'cashback' },

  { id:'e-1', type:'event',  title:'Easter Event: wager ₱3,000 on Sports', rewardLabel:'₱200', progress:1200, target:3000, status:'in_progress', icon:'sports', multiplier:2, expiresAt: dayjs().add(2,'day').add(3,'hour').toISOString() },
  { id:'e-2', type:'event',  title:'Play 10 rounds of Bingo', rewardLabel:'₱100', progress:7, target:10, status:'in_progress', icon:'bingo', expiresAt: dayjs().add(2,'day').toISOString() },
];

export const mockCashback: CashbackMeta = {
  dailyAmount: 320,
  weeklyAmount: 1810,
  rates: [
    { label:'Slots',   rate: 0.8 },
    { label:'Fishing', rate: 1.0 },
    { label:'Live',    rate: 0.5 }
  ],
};
`
);

write(
  "lib/rewardsMock.ts",
  `
import type { Mission } from '@/types/rewards';
import { mockMissions, mockCashback } from '@/mock/missions';

const sleep = (ms:number)=>new Promise(res=>setTimeout(res, ms));
const randomFail = (p=0.08)=> Math.random() < p;

export async function apiFetchRewards(): Promise<{missions: any[]; cashback: any; total: number; claimable: number;}> {
  await sleep(500 + Math.random()*600);
  const cache = typeof window !== 'undefined' ? localStorage.getItem('__rewards_cache__') : null;
  if (cache) return JSON.parse(cache);
  return { missions: mockMissions, cashback: mockCashback, total: 11250, claimable: 320 };
}

export async function apiClaimMission(id: string, missions: Mission[], total: number, claimable: number) {
  await sleep(300 + Math.random()*300);
  if (randomFail()) throw new Error('Network error, please try again.');
  const m = missions.find(x=>x.id===id);
  if (!m || m.status!=='claim') return { missions, total, claimable };
  const cash = m.rewardLabel.startsWith('₱') ? Number(m.rewardLabel.replace(/[₱, ]/g,'')) : 0;
  const updated = missions.map(x => x.id===id ? {...x, status:'completed'} : x);
  return { missions: updated, total: total + cash, claimable: claimable + cash, last: cash };
}

export async function apiClaimAll(missions: Mission[], total: number, claimable: number) {
  await sleep(500 + Math.random()*500);
  if (randomFail(0.06)) throw new Error('Server busy, try again.');
  let add = 0;
  const updated = missions.map(x=>{
    if (x.status==='claim') {
      if (x.rewardLabel.startsWith('₱')) add += Number(x.rewardLabel.replace(/[₱, ]/g,''));
      return {...x, status:'completed'};
    }
    return x;
  });
  return { missions: updated, total: total + add, claimable: claimable + add, last: add };
}
`
);

/* -----------------------------
   5) Zustand Store（含金币飞入/双扫/Toast等）
--------------------------------*/
write(
  "stores/rewardsStore.ts",
  `
'use client';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Mission, MissionType, CashbackMeta } from '@/types/rewards';
import { apiFetchRewards, apiClaimMission, apiClaimAll } from '@/lib/rewardsMock';

type TabKey = MissionType;
interface FlyCoin { id: string; from: DOMRect; to: DOMRect; size: number; hue: number }
interface Spark { id: string; x: number; y: number }
interface ToastItem { id: string; text: string }

function coinsForAmount(amount: number) {
  if (!amount || amount <= 0) return 6;
  const base = 3 + Math.round(Math.log10(amount + 1) * 6);
  const tier = amount >= 1000 ? 3 : amount >= 500 ? 2 : amount >= 200 ? 1 : 0;
  return Math.min(18, base + tier);
}
function coinSizeForAmount(amount: number) {
  if (!amount || amount <= 0) return 24;
  const sz = 22 + Math.log10(amount + 1) * 4;
  return Math.max(22, Math.min(34, Math.round(sz)));
}
function coinHueForAmount(amount: number) {
  if (!amount || amount <= 0) return 50;
  const v = Math.max(0, Math.min(1, Math.log10(amount) / 3));
  return Math.round(50 - 10 * v);
}

interface RewardsState {
  tab: TabKey; loading: boolean; error?: string | null;
  missions: Mission[]; cashback: CashbackMeta; totalEarned: number; claimable: number;
  summaryEl: HTMLElement | null; flyCoins: FlyCoin[]; sparks: Spark[]; toasts: ToastItem[];
  shineTick: number; lastClaimAmount: number;
  setTab: (t: TabKey) => void; load: () => Promise<void>;
  claimMission: (id: string, fromRect?: DOMRect) => Promise<void>;
  claimAll: (fromRect?: DOMRect) => Promise<void>;
  updateMission: (id: string, patch: Partial<Mission>) => void;
  setSummaryEl: (el: HTMLElement | null) => void;
  spawnCoin: (from: DOMRect, opts?: { count?: number; amount?: number }) => void;
  removeCoin: (id: string) => void;
  addSparkAtSummary: () => void; removeSpark: (id: string) => void;
  pushToast: (text: string) => void; popToast: (id: string) => void;
}

export const useRewardsStore = create<RewardsState>()(
  persist((set, get) => ({
    tab: 'daily', loading: false, error: null,
    missions: [], cashback: { dailyAmount: 0, weeklyAmount: 0, rates: [] },
    totalEarned: 0, claimable: 0,
    summaryEl: null, flyCoins: [], sparks: [], toasts: [],
    shineTick: 0, lastClaimAmount: 0,
    setTab: (t) => set({ tab: t }),
    load: async () => {
      set({ loading: true, error: null });
      try {
        const data = await apiFetchRewards();
        set({ ...data, lastClaimAmount: 0 });
        if (typeof window !== 'undefined') {
          localStorage.setItem('__rewards_cache__', JSON.stringify(data));
        }
      } catch (e:any) {
        set({ error: e?.message || 'Load failed' });
      } finally {
        set({ loading: false });
      }
    },
    claimMission: async (id, fromRect) => {
      const { missions, totalEarned, claimable } = get();
      const m = missions.find(x => x.id === id);
      const cash = m?.rewardLabel?.startsWith('₱') ? Number(m!.rewardLabel.replace(/[₱, ]/g, '')) : 0;
      if (fromRect) get().spawnCoin(fromRect, { amount: cash });
      try {
        const res = await apiClaimMission(id, missions, totalEarned, claimable);
        set({ missions: res.missions, totalEarned: res.total, claimable: res.claimable, lastClaimAmount: cash });
        get().addSparkAtSummary();
        if (cash > 0) get().pushToast(\`+₱\${cash.toLocaleString()}\`);
        localStorage.setItem('__rewards_cache__', JSON.stringify({
          missions: res.missions, cashback: get().cashback, total: res.total, claimable: res.claimable
        }));
      } catch (e:any) {
        set({ error: e?.message || 'Claim failed' });
        get().pushToast('Claim failed, try again');
      }
    },
    claimAll: async (fromRect) => {
      const { missions, totalEarned, claimable } = get();
      const sum = missions.reduce((acc, x) => {
        if (x.status === 'claim' && x.rewardLabel.startsWith('₱')) {
          acc += Number(x.rewardLabel.replace(/[₱, ]/g, ''));
        }
        return acc;
      }, 0);
      if (sum && fromRect) get().spawnCoin(fromRect, { amount: sum });
      try {
        const res = await apiClaimAll(missions, totalEarned, claimable);
        set({ missions: res.missions, totalEarned: res.total, claimable: res.claimable, lastClaimAmount: sum });
        get().addSparkAtSummary();
        if (sum > 0) get().pushToast(\`+₱\${sum.toLocaleString()}\`);
        localStorage.setItem('__rewards_cache__', JSON.stringify({
          missions: res.missions, cashback: get().cashback, total: res.total, claimable: res.claimable
        }));
      } catch (e:any) {
        set({ error: e?.message || 'Claim all failed' });
        get().pushToast('Claim all failed');
      }
    },
    updateMission: (id, patch) => { set(s => ({ missions: s.missions.map(m => m.id===id ? { ...m, ...patch } : m) })); },
    setSummaryEl: (el) => set({ summaryEl: el }),
    spawnCoin: (from, opts = {}) => {
      const to = get().summaryEl?.getBoundingClientRect(); if (!to) return;
      const amount = opts.amount ?? 50;
      const count  = Math.min(24, Math.max(3, opts.count ?? coinsForAmount(amount)));
      const size   = coinSizeForAmount(amount);
      const hue    = coinHueForAmount(amount);
      const arr = [];
      for (let i=0;i<count;i++){
        const id = Math.random().toString(36).slice(2);
        const jx = (Math.random()-0.5)*22, jy=(Math.random()-0.5)*22;
        arr.push({ id, from: new DOMRect(from.left + jx, from.top + jy, from.width, from.height), to, size, hue });
      }
      set(s => ({ flyCoins: [...s.flyCoins, ...arr] }));
    },
    removeCoin: (id) => set(s => ({ flyCoins: s.flyCoins.filter(c => c.id !== id) })),
    addSparkAtSummary: () => {
      const to = get().summaryEl?.getBoundingClientRect(); if (!to) return;
      const id = Math.random().toString(36).slice(2);
      const x = to.left + to.width/2, y = to.top + to.height/2;
      set(s => ({ sparks: [...s.sparks, { id, x, y }], shineTick: s.shineTick + 1 }));
      setTimeout(() => get().removeSpark(id), 600);
    },
    removeSpark: (id) => set(s => ({ sparks: s.sparks.filter(sp => sp.id !== id) })),
    pushToast: (text) => { const id=Math.random().toString(36).slice(2); set(s => ({ toasts:[...s.toasts,{id,text}] })); setTimeout(()=>get().popToast(id),2200); },
    popToast: (id) => set(s => ({ toasts: s.toasts.filter(t => t.id !== id) })),
  }), {
    name: '__rewards_store__',
    storage: createJSONStorage(() => localStorage),
    partialize: (s) => ({ tab:s.tab, missions:s.missions, cashback:s.cashback, totalEarned:s.totalEarned, claimable:s.claimable }),
  })
);
`
);

/* -----------------------------
   6) UI 组件（高保真）
--------------------------------*/
write(
  "components/rewards/ProgressBar.tsx",
  `
'use client';
import React from 'react'; import clsx from 'clsx';
export default function ProgressBar({ value, max, className }:{ value: number; max: number; className?: string; }) {
  const pct = Math.max(0, Math.min(100, (value / Math.max(1, max)) * 100));
  return (<div className={clsx('h-1.5 w-full rounded-full bg-gray-200/70 dark:bg-gray-700/70', className)}>
    <div style={{ width: \`\${pct}%\` }} className="h-full rounded-full bg-gradient-to-r from-[#7B4DFF] to-[#F04495] transition-[width] duration-300" />
  </div>);
}
`
);

write(
  "components/rewards/RewardIcon.tsx",
  `
'use client';
import Image from 'next/image'; import React from 'react';
export default function RewardIcon({ name, size = 22, className = '' }:{ name: string; size?: number; className?: string; }) {
  const path = \`/icons/rewards/\${name}.svg\`;
  return (<Image src={path} alt={name} width={size} height={size} className={className}
    onError={(e)=>{ (e.target as HTMLImageElement).style.display='none'; }} />);
}
`
);

write(
  "components/rewards/CoinFlyOverlay.tsx",
  `
'use client';
import React from 'react'; import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { useRewardsStore } from '@/stores/rewardsStore';
export interface FlyCoin { id: string; from: DOMRect; to: DOMRect; size: number; hue: number }
export default function CoinFlyOverlay({ coins, onDone }:{ coins: FlyCoin[]; onDone: (id: string) => void; }) {
  if (typeof window === 'undefined') return null;
  const reduce = useReducedMotion(); const addSparkAtSummary = useRewardsStore(s => s.addSparkAtSummary);
  return createPortal(<div className="pointer-events-none fixed inset-0 z-[1000]">
    <svg width="0" height="0" className="absolute"><defs>
      <filter id="goldGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      <filter id="neonGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    </defs></svg>
    {coins.map(c => { const start={x:c.from.left+c.from.width/2,y:c.from.top+c.from.height/2}; const end={x:c.to.left+c.to.width/2,y:c.to.top+c.to.height/2};
      const duration = reduce ? 0.45 : 0.9 + Math.random() * 0.15; const delay = reduce ? 0 : Math.random() * 0.15; const rotate = Math.random() * 360; const scaleKey = reduce ? 1 : [0.75,1.08,1];
      return (<motion.div key={c.id} initial={{x:start.x,y:start.y,scale:0.6,opacity:0}} animate={{x:end.x,y:end.y,scale:scaleKey as any,opacity:1,rotate}}
        transition={{duration,ease:[0.25,0.46,0.45,0.94],delay}} onAnimationComplete={()=>{ addSparkAtSummary(); onDone(c.id); }}
        className="absolute -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_14px_rgba(255,185,80,0.6)] dark:drop-shadow-[0_0_22px_rgba(255,210,120,0.95)] dark:mix-blend-screen">
        <svg width={c.size} height={c.size} viewBox="0 0 64 64" className="dark:[filter:url(#neonGlow)] [filter:url(#goldGlow)]">
          <defs><radialGradient id={\`coinGrad-\${c.id}\`} cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor={\`hsl(\${c.hue}, 100%, 90%)\`} />
            <stop offset="45%" stopColor={\`hsl(\${c.hue}, 100%, 70%)\`} />
            <stop offset="100%" stopColor={\`hsl(\${c.hue-10}, 100%, 55%)\`} />
          </radialGradient></defs>
          <circle cx="32" cy="32" r="28" fill={\`url(#coinGrad-\${c.id})\`} />
          <circle cx="32" cy="32" r="22" fill="rgba(255,255,255,0.15)" />
          <path d="M22 34h20v-4H22z" fill="rgba(130,80,0,0.45)"/>
        </svg>
      </motion.div>); })}
  </div>, document.body);
}
`
);

write(
  "components/rewards/ToastStack.tsx",
  `
'use client';
import { motion, AnimatePresence } from 'framer-motion';
import React from 'react'; import { useRewardsStore } from '@/stores/rewardsStore';
export default function ToastStack() {
  const toasts = useRewardsStore(s => s.toasts); const pop = useRewardsStore(s => s.popToast);
  return (<div className="pointer-events-none fixed right-3 top-3 z-[1100] space-y-2">
    <AnimatePresence>{toasts.map(t=>(
      <motion.div key={t.id} initial={{opacity:0,y:-8,scale:0.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-8,scale:0.96}}
        transition={{duration:0.18}} onClick={()=>pop(t.id)}
        className="pointer-events-auto select-none rounded-xl bg-gray-900/90 px-3 py-1.5 text-sm font-semibold text-white shadow-lg ring-1 ring-white/10 backdrop-blur dark:bg-gray-800/95">
        {t.text}
      </motion.div>
    ))}</AnimatePresence>
  </div>);
}
`
);

write(
  "components/rewards/SparkOverlay.tsx",
  `
'use client';
import React from 'react'; import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion'; import { useRewardsStore } from '@/stores/rewardsStore';
export default function SparkOverlay() {
  const sparks = useRewardsStore(s => s.sparks); if (typeof window === 'undefined') return null;
  return createPortal(<div className="pointer-events-none fixed inset-0 z-[1000]"><AnimatePresence>
    {sparks.map(s=>(
      <motion.div key={s.id} initial={{opacity:0,scale:0.6}} animate={{opacity:1,scale:1.15}} exit={{opacity:0,scale:1.3}} transition={{duration:0.4,ease:[0.2,0.6,0.2,1]}}
        className="absolute -translate-x-1/2 -translate-y-1/2" style={{left:s.x,top:s.y}}>
        <div className="relative"><div className="h-10 w-10 rounded-full bg-amber-300/60 blur-md dark:bg-amber-200/70" />
          <div className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80 blur-[2px]" />
        </div>
      </motion.div>
    ))}
  </AnimatePresence></div>, document.body);
}
`
);

write(
  "components/rewards/NumberTicker.tsx",
  `
'use client';
import React from 'react'; function easeOutCubic(t:number){ return 1 - Math.pow(1 - t, 3); }
export default function NumberTicker({ value, duration=600, className, prefix='₱', locale='en-PH'
}:{ value: number; duration?: number; className?: string; prefix?: string; locale?: string; }) {
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [display, setDisplay] = React.useState(value); const prevRef = React.useRef(value);
  React.useEffect(()=>{ if (reduce) { setDisplay(value); prevRef.current = value; return; }
    const start = performance.now(); const from = prevRef.current; const to = value; const diff = to - from; let raf:number;
    const tick = (now:number)=>{ const t = Math.min(1, (now - start) / duration); const eased = easeOutCubic(t);
      setDisplay(from + diff * eased); if (t < 1) raf = requestAnimationFrame(tick); else prevRef.current = value; };
    raf = requestAnimationFrame(tick); return ()=> cancelAnimationFrame(raf);
  }, [value, duration, reduce]);
  const formatted = new Intl.NumberFormat(locale).format(Math.round(display));
  return <span className={className}>{prefix}{formatted}</span>;
}
`
);

write(
  "components/rewards/ShineSweep.tsx",
  `
'use client';
import React from 'react'; import { motion, AnimatePresence } from 'framer-motion';
export default function ShineSweep({ tick, doubleSweep }:{ tick: number; doubleSweep?: boolean }) {
  return (<AnimatePresence mode="popLayout">
    <motion.span key={\`\${tick}-1\`} initial={{ x: '-120%', opacity: 0.0 }} animate={{ x: '120%', opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.25,0.6,0.3,1] }}
      className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent blur-[2px] dark:via-white/30" />
    {doubleSweep && (<motion.span key={\`\${tick}-2\`} initial={{ x: '-120%', opacity: 0.0 }} animate={{ x: '120%', opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.25,0.6,0.3,1], delay: 0.3 }}
      className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent blur-[2px] dark:via-white/30" />)}
  </AnimatePresence>);
}
`
);

write(
  "components/rewards/Tabs.tsx",
  `
'use client';
import React, { useRef } from 'react'; import clsx from 'clsx'; import { motion } from 'framer-motion';
import { useRewardsStore } from '@/stores/rewardsStore'; import { useTranslations } from 'next-intl';

export default function Tabs() {
  const t = useTranslations(); const tab = useRewardsStore(s => s.tab); const setTab = useRewardsStore(s => s.setTab);
  const missions = useRewardsStore(s => s.missions); const btnRef = useRef<HTMLButtonElement|null>(null);
  const pendingCount = missions.filter(m=>m.type===tab && m.status==='claim').length;
  const tabs = [ { key:'daily', label: t('rewards.tabs.daily') }, { key:'weekly', label: t('rewards.tabs.weekly') }, { key:'event', label: t('rewards.tabs.event') } ] as const;
  return (<div className="sticky top-0 z-10 bg-white/85 dark:bg-gray-900/85 backdrop-blur supports-[backdrop-filter]:bg-white/60">
    <div className="mx-auto flex w-full max-w-[420px] items-center gap-2 px-4 pt-3">
      <div className="relative flex rounded-full bg-gray-100 p-1 dark:bg-gray-800/80 dark:ring-1 dark:ring-white/10">
        {tabs.map(ti => { const active = tab === ti.key;
          return (<button key={ti.key} onClick={() => setTab(ti.key)}
            className={clsx('relative z-[1] rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
              active ? 'text-white' : 'text-gray-600 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white')}>
            {ti.label}
            {active && (<motion.span layoutId="tab-pill"
              className="absolute inset-0 -z-[1] rounded-full bg-gradient-to-r from-[#7B4DFF] to-[#F04495] shadow-[0_0_10px_#7B4DFF] dark:shadow-[0_0_16px_#9D6BFF]"
              transition={{ type: 'spring', stiffness: 360, damping: 30 }} />)}
          </button>); })}
      </div>
      <div className="ml-auto relative">
        <button ref={btnRef} onClick={()=>{ const rect = btnRef.current?.getBoundingClientRect(); try { navigator.vibrate?.(20); } catch {} ; useRewardsStore.getState().claimAll(rect); }}
          className="rounded-full bg-gradient-to-r from-[#FFB300] to-[#FF8A00] px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:brightness-110 dark:drop-shadow-[0_0_10px_rgba(255,180,80,0.6)]">
          {t('rewards.claimAll')}
        </button>
        {pendingCount > 0 && (<span className="absolute -top-1 -right-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
          {pendingCount > 9 ? '9+' : pendingCount}
        </span>)}
      </div>
    </div>
  </div>);
}
`
);

write(
  "components/rewards/MissionCard.tsx",
  `
'use client';
import React, { useMemo } from 'react'; import { motion } from 'framer-motion'; import clsx from 'clsx'; import dayjs from 'dayjs';
import ProgressBar from './ProgressBar'; import RewardIcon from './RewardIcon'; import { useRewardsStore } from '@/stores/rewardsStore';
import type { Mission } from '@/types/rewards'; import { useTranslations } from 'next-intl';
export default function MissionCard({ m }: { m: Mission }) {
  const t = useTranslations(); const updateMission = useRewardsStore(s => s.updateMission);
  const timeLeft = useMemo(() => { if (!m.expiresAt) return null; const diff = dayjs(m.expiresAt).diff(dayjs(), 'second'); if (diff <= 0) return 'Ended';
    const d = Math.floor(diff/86400), h = Math.floor((diff%86400)/3600), mm = Math.floor((diff%3600)/60); return \`\${d}d \${h}h \${mm}m\`; }, [m.expiresAt]);
  const actionBtn = (() => { const base = 'rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm';
    switch (m.status) {
      case 'start': return <button className={clsx(base,'bg-[#7B4DFF] text-white')} onClick={()=>updateMission(m.id,{status:'in_progress'})}>{t('rewards.start')}</button>;
      case 'in_progress': return <button className={clsx(base,'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-100')}>{t('rewards.inProgress')}</button>;
      case 'claim': return (<motion.button whileTap={{ scale: 0.98 }} className={clsx(base,'bg-gradient-to-r from-[#F04495] to-[#7B4DFF] text-white')}
        onClick={(e)=>{ const rect = (e.currentTarget as HTMLButtonElement).getBoundingClientRect(); try { navigator.vibrate?.(15); } catch {} ; useRewardsStore.getState().claimMission(m.id, rect); }}>
        {t('rewards.claim')}</motion.button>);
      case 'completed': return <button className={clsx(base,'bg-gray-100 text-gray-400 dark:bg-gray-700/60 dark:text-gray-400')}>{t('rewards.completed')}</button>;
    }
  })();
  return (<motion.div layout className="rounded-2xl bg-white dark:bg-gray-800 p-3 shadow-[0_6px_24px_-8px_rgba(0,0,0,0.15)] dark:shadow-[0_8px_28px_-10px_rgba(0,0,0,0.6)] border border-transparent dark:border-white/5">
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-purple-50 dark:bg-[linear-gradient(135deg,#2b2144,#3b2b5f)]"><RewardIcon name={m.icon || 'gift'} size={22} /></div>
      <div className="flex-1">
        <div className="flex items-start justify-between gap-2">
          <div><p className="text-[15px] font-semibold text-gray-900 dark:text-white">{m.title}</p>
            <div className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{m.progress.toLocaleString()} / {m.target.toLocaleString()}</div>
          </div>
          <div className="shrink-0 text-right">
            <div className="text-[13px] font-bold text-[#FF8A00] drop-shadow-[0_0_6px_rgba(255,160,60,0.35)]">{m.rewardLabel}{m.multiplier ? (<span className="ml-1 rounded bg-[#FFF5DA] px-1 py-0.5 text-[10px] font-bold text-[#FF8A00]">x{m.multiplier}</span>) : null}</div>
            {timeLeft && <div className="text-[11px] text-gray-400">Ends in {timeLeft}</div>}
          </div>
        </div>
        <div className="mt-2"><ProgressBar value={m.progress} max={m.target} /></div>
      </div>
    </div>
    <div className="mt-3 flex justify-end">{actionBtn}</div>
  </motion.div>);
}
`
);

write(
  "components/rewards/CashbackPanel.tsx",
  `
'use client';
import React from 'react'; import type { CashbackMeta } from '@/types/rewards'; import { useTranslations } from 'next-intl';
export default function CashbackPanel({ meta }: { meta: CashbackMeta }) {
  const t = useTranslations();
  return (<div className="rounded-2xl bg-white dark:bg-gray-800 p-4 shadow dark:shadow-[0_8px_28px_-10px_rgba(0,0,0,0.6)]">
    <div className="mb-2 text-base font-semibold text-gray-900 dark:text-white">{t('rewards.cashback')}</div>
    <div className="flex items-center justify-between text-sm"><div className="text-gray-600 dark:text-gray-300">{t('rewards.today')}</div><div className="font-bold text-[#FF8A00]">₱{meta.dailyAmount.toLocaleString()}</div></div>
    <div className="mt-1 flex items-center justify-between text-sm"><div className="text-gray-600 dark:text-gray-300">{t('rewards.thisWeek')}</div><div className="font-bold text-[#FF8A00]">₱{meta.weeklyAmount.toLocaleString()}</div></div>
    <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-gray-600 dark:text-gray-300">
      {meta.rates.map(r=>(<div key={r.label} className="rounded-lg bg-gray-50 dark:bg-gray-700/50 p-2 text-center"><div className="font-medium">{r.label}</div><div className="font-semibold text-[#7B4DFF]">{r.rate}%</div></div>))}
    </div>
  </div>);
}
`
);

write(
  "components/rewards/InvitePanel.tsx",
  `
'use client';
import React from 'react'; import { motion, useReducedMotion } from 'framer-motion'; import { useTranslations } from 'next-intl';
export default function InvitePanel() {
  const t = useTranslations(); const reduce = useReducedMotion();
  const anim = reduce ? {} : { animate:{scale:[1,1.04,1]}, transition:{duration:1.6, repeat:Infinity, repeatType:'mirror', ease:'easeInOut'} };
  return (<div className="rounded-2xl bg-white dark:bg-gray-800 p-4 shadow dark:shadow-[0_8px_28px_-10px_rgba(0,0,0,0.6)]">
    <div className="mb-2 text-base font-semibold text-gray-900 dark:text-white">{t('rewards.referTitle')}</div>
    <p className="text-sm text-gray-600 dark:text-gray-300">{t('rewards.referDesc')}</p>
    <div className="mt-3 flex gap-2">
      <motion.button whileHover={{ scale: 1 }} whileTap={{ scale: 0.98 }} {...anim}
        className="rounded-xl bg-gradient-to-r from-[#FFB300] to-[#FF8A00] px-4 py-2 text-sm font-semibold text-white shadow hover:brightness-110 dark:drop-shadow-[0_0_12px_rgba(255,190,90,0.6)]">
        {t('rewards.inviteNow')}
      </motion.button>
      <button className="rounded-xl bg-gray-100 dark:bg-gray-700 dark:text-gray-100 px-3 py-2 text-sm">{t('rewards.copyLink')}</button>
    </div>
  </div>);
}
`
);

write(
  "components/rewards/EventBanner.tsx",
  `
'use client';
import React from 'react'; import dayjs from 'dayjs'; import { useTranslations } from 'next-intl';
export default function EventBanner({ title, endsAt }:{ title: string; endsAt: string }) {
  const t = useTranslations(); const [now, setNow] = React.useState(dayjs());
  React.useEffect(()=>{ const tm = setInterval(()=>setNow(dayjs()), 1000); return ()=>clearInterval(tm); }, []);
  const diff = dayjs(endsAt).diff(now, 'second'); const ended = diff <= 0;
  const d = Math.max(0, Math.floor(diff/86400)), h = Math.max(0, Math.floor((diff%86400)/3600)), m = Math.max(0, Math.floor((diff%3600)/60));
  return (<div className="rounded-2xl bg-gradient-to-br from-[#5A2DFF] to-[#B10F6B] p-4 text-white shadow dark:shadow-[0_10px_30px_-10px_rgba(91,41,255,0.45)]">
    <div className="text-lg font-bold">{title}</div>
    <div className="mt-1 text-sm/5 opacity-95">{ended ? 'Event ended' : \`\${t('rewards.eventEnds')}: \${d}d \${h}h \${m}m\`}</div>
  </div>);
}
`
);

write(
  "components/rewards/Skeleton.tsx",
  `
'use client';
export function SkeletonList() {
  return (<div className="space-y-3">
    {Array.from({length:4}).map((_,i)=>(<div key={i} className="animate-pulse rounded-2xl bg-white dark:bg-gray-800 p-3 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-gray-200 dark:bg-gray-700" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-2/3 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-3 w-1/3 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-1.5 w-full rounded bg-gray-200 dark:bg-gray-700" />
        </div>
        <div className="h-6 w-16 rounded-full bg-gray-200 dark:bg-gray-700" />
      </div>
    </div>))}
  </div>);
}
`
);

write(
  "components/rewards/RewardsPage.tsx",
  `
'use client';
import React, { useEffect, useRef } from 'react'; import { motion } from 'framer-motion';
import Tabs from './Tabs'; import MissionCard from './MissionCard'; import CashbackPanel from './CashbackPanel'; import InvitePanel from './InvitePanel'; import EventBanner from './EventBanner';
import CoinFlyOverlay from './CoinFlyOverlay'; import ToastStack from './ToastStack'; import SparkOverlay from './SparkOverlay'; import NumberTicker from './NumberTicker'; import ShineSweep from './ShineSweep';
import { useRewardsStore } from '@/stores/rewardsStore'; import { SkeletonList } from './Skeleton'; import { useTranslations } from 'next-intl';
export default function RewardsPage() {
  const t = useTranslations(); const { tab, missions, cashback, flyCoins, loading, error, shineTick, lastClaimAmount } = useRewardsStore();
  useEffect(()=>{ useRewardsStore.getState().load(); }, []);
  const summaryRef = useRef<HTMLDivElement|null>(null); const setSummaryEl = useRewardsStore(s => s.setSummaryEl);
  useEffect(()=>{ if (summaryRef.current) setSummaryEl(summaryRef.current); }, [setSummaryEl]);
  const filtered = missions.filter(m => m.type === tab); const doubleSweep = lastClaimAmount >= 1000;
  return (<div className="mx-auto w-full max-w-[420px]">
    <div className="sticky top-0 z-20 bg-white/80 dark:bg-gray-900/80 px-4 pb-2 pt-3 backdrop-blur">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-xs text-gray-500 dark:text-gray-400">{t('rewards.title')}</div>
          <div className="relative inline-block" ref={summaryRef}>
            <motion.span key={shineTick} initial={{ scale: 1 }} animate={{ scale: [1,1.05,1] }}
              transition={{ duration: 0.35, times: [0,0.5,1], ease: [0.2,0.8,0.2,1] }}
              className={\`relative z-[1] inline-block \${doubleSweep ? 'animate-sweep-twice bg-gradient-to-r from-yellow-400 via-white to-yellow-400 bg-[length:200%_100%] bg-clip-text text-transparent' : ''}\`}>
              <NumberTicker value={useRewardsStore.getState().totalEarned} className={\`\${doubleSweep ? '' : 'text-2xl font-extrabold text-gray-900 dark:text-white'} text-2xl font-extrabold\`} />
            </motion.span>
            <ShineSweep tick={shineTick} doubleSweep={doubleSweep} />
          </div>
          {error ? (<div className="mt-1 flex items-center gap-2 text-xs text-red-500">
            <span>{error}</span><button onClick={() => useRewardsStore.getState().load()} className="rounded bg-red-500 px-2 py-0.5 text-white hover:bg-red-600">{t('rewards.retry')}</button>
          </div>) : null}
        </div>
        <button className="rounded-full bg-gradient-to-r from-[#FFB300] to-[#FF8A00] px-4 py-2 text-sm font-semibold text-white shadow hover:brightness-110 dark:drop-shadow-[0_0_12px_rgba(255,190,90,0.6)]">
          {t('rewards.withdraw')}
        </button>
      </div>
    </div>
    <Tabs />
    <div className="space-y-4 px-4 pb-24 pt-3">
      {tab === 'event' && filtered.length > 0 && filtered[0].expiresAt && (<EventBanner title="Easter Event" endsAt={filtered[0].expiresAt!} />)}
      {loading ? (<SkeletonList />) : (<div className="space-y-3">
        {filtered.map(m => <MissionCard key={m.id} m={m} />)}
        {!filtered.length && (<div className="rounded-xl bg-gray-50 dark:bg-gray-800/60 p-4 text-center text-sm text-gray-500 dark:text-gray-300">{t('rewards.noMissions')}</div>)}
      </div>)}
      {!loading && tab !== 'event' && (<><CashbackPanel meta={cashback} /><InvitePanel /></>)}
    </div>
    <CoinFlyOverlay coins={flyCoins} onDone={(id)=>useRewardsStore.getState().removeCoin(id)} />
    <SparkOverlay /><ToastStack />
  </div>);
}
`
);

/* -----------------------------
   7) 占位 SVG 图标
--------------------------------*/
const icons = {
  "login.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#7B4DFF"><path d="M10 3h9a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-9v-2h8V5h-8V3z"/><path d="M3 12l5-5v3h6v4H8v3z" fill="#F04495"/></svg>`,
  "slots.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#FF8A00"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="8" cy="12" r="2" fill="#fff"/><circle cx="12" cy="12" r="2" fill="#fff"/><circle cx="16" cy="12" r="2" fill="#fff"/></svg>`,
  "free-spins.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#00C2FF"><path d="M12 2l2.4 4.9L20 8l-4 3.9.9 5.6L12 15.8 7.1 17.5 8 11.9 4 8l5.6-1.1z"/></svg>`,
  "chest.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#B26A00"><path d="M3 9h18v10H3z"/><path d="M4 5h16v4H4z" fill="#D28A20"/></svg>`,
  "cashback.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#22C55E"><path d="M12 3a9 9 0 100 18 9 9 0 000-18zm1 5v2h3v2h-3v2h-2v-2H8v-2h3V8h2z"/></svg>`,
  "sports.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#2563EB"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18" stroke="#fff" stroke-width="2"/></svg>`,
  "bingo.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#EC4899"><circle cx="12" cy="12" r="9"/><text x="12" y="16" font-size="10" text-anchor="middle" fill="#fff">B</text></svg>`,
  "gift.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#F59E0B"><path d="M4 8h16v12H4z"/><path d="M2 8h20v3H2z"/><path d="M11 4h2v16h-2z"/></svg>`
};

Object.entries(icons).forEach(([name, svg]) => {
  write(`public/icons/rewards/${name}`, svg);
});

console.log("\n🎉 Done! 现在运行:  npm run dev  然后打开  http://localhost:3000/en/rewards");
