import type { Mission } from '@/types/rewards';
import { mockMissions, mockCashback } from '@/mock/missions';

const sleep = (ms:number)=>new Promise(res=>setTimeout(res, ms));
const randomFail = (p=0.08)=> Math.random() < p;

export async function apiFetchRewards(): Promise<{missions: Mission[]; cashback: any; total: number; claimable: number;}> {
  await sleep(500 + Math.random()*600);
  const cache = typeof window !== 'undefined' ? localStorage.getItem('__rewards_cache__') : null;
  if (cache) {
    try {
      const parsed = JSON.parse(cache);
      // 确保数据结构正确
      return {
        missions: Array.isArray(parsed.missions) ? parsed.missions.filter(m => m && m.id) : mockMissions,
        cashback: parsed.cashback || mockCashback,
        total: parsed.total || 11250,
        claimable: parsed.claimable || 320
      };
    } catch (e) {
      // 缓存数据损坏，使用默认数据
      console.warn('Corrupted cache data, using defaults');
    }
  }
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

