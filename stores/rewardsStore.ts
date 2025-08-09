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
        if (cash > 0) get().pushToast(`+₱${cash.toLocaleString()}`);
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
        if (sum > 0) get().pushToast(`+₱${sum.toLocaleString()}`);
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

