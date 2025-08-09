import type { Mission, CashbackMeta } from '@/types/rewards';
import dayjs from 'dayjs';

export const mockMissions: Mission[] = [
  // Daily Missions - 签到和日常任务
  { id:'d-1', type:'daily', title:'Daily Check-in', rewardLabel:'₱200', progress:1, target:1, status:'claim', icon:'login' },
  { id:'d-2', type:'daily', title:'Bet ₱500 today', rewardLabel:'₱150', progress:200, target:500, status:'in_progress', icon:'slots' },
  { id:'d-3', type:'daily', title:'Complete 10 Slots games', rewardLabel:'₱100', progress:2, target:10, status:'in_progress', icon:'slots' },
  { id:'d-4', type:'daily', title:'Try 3 different games', rewardLabel:'10 Free Spins', progress:1, target:3, status:'in_progress', icon:'gift' },
  { id:'d-5', type:'daily', title:'Share to TikTok', rewardLabel:'₱80', progress:0, target:1, status:'start', icon:'gift' },
  { id:'d-6', type:'daily', title:'Invite 1 friend', rewardLabel:'₱300', progress:0, target:1, status:'start', icon:'gift' },

  // Weekly Missions - 周累计任务
  { id:'w-1', type:'weekly', title:'Weekly bet ₱5,000', rewardLabel:'₱500', progress:2400, target:5000, status:'in_progress', icon:'cashback' },
  { id:'w-2', type:'weekly', title:'Win 15 Sports bets', rewardLabel:'₱800', progress:8, target:15, status:'in_progress', icon:'sports' },
  { id:'w-3', type:'weekly', title:'Complete 12 Daily missions', rewardLabel:'₱1,200', progress:4, target:12, status:'in_progress', icon:'chest', multiplier:2 },
  { id:'w-4', type:'weekly', title:'Invite 5 friends', rewardLabel:'₱2,000', progress:1, target:5, status:'in_progress', icon:'gift' },
  { id:'w-5', type:'weekly', title:'Collect 5 Treasure Keys', rewardLabel:'Mystery Chest', progress:2, target:5, status:'in_progress', icon:'chest' },

  // Event Missions - 活动任务链
  { id:'e-1', type:'event', title:'Event: Bet ₱8,888', rewardLabel:'₱1,500', progress:3200, target:8888, status:'in_progress', icon:'sports', multiplier:3, expiresAt: dayjs().add(1,'day').add(12,'hour').toISOString() },
  { id:'e-2', type:'event', title:'Bet on 8 matches', rewardLabel:'₱800', progress:3, target:8, status:'in_progress', icon:'sports', expiresAt: dayjs().add(1,'day').add(12,'hour').toISOString() },
  { id:'e-3', type:'event', title:'50 themed spins', rewardLabel:'₱1,000', progress:22, target:50, status:'in_progress', icon:'slots', multiplier:2, expiresAt: dayjs().add(1,'day').add(12,'hour').toISOString() },
  { id:'e-4', type:'event', title:'Reach Top 50 on leaderboard', rewardLabel:'₱5,000', progress:0, target:1, status:'start', icon:'chest', multiplier:5, expiresAt: dayjs().add(1,'day').add(12,'hour').toISOString() },
];

export const mockCashback: CashbackMeta = {
  dailyAmount: 420,
  weeklyAmount: 2150,
  rates: [
    { label:'Slots',   rate: 0.8 },
    { label:'Fishing', rate: 1.0 },
    { label:'Live',    rate: 0.5 },
    { label:'Sports',  rate: 0.3 }
  ],
};

