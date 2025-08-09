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

