export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  category: 'general' | 'benefits' | 'upgrade' | 'bonus';
}

export const faqData: FaqItem[] = [
  {
    id: 1,
    question: 'What is VIP Club?',
    answer: 'VIP Club is our exclusive membership program that rewards loyal players with special benefits, bonuses, and exclusive perks based on their VIP level.',
    category: 'general'
  },
  {
    id: 2,
    question: 'How do I become a VIP member?',
    answer: 'You automatically become a VIP member when you reach the minimum deposit requirement. Your VIP level is determined by your total deposit amount.',
    category: 'general'
  },
  {
    id: 3,
    question: 'How do I upgrade my VIP level?',
    answer: 'To upgrade your VIP level, you need to reach the required deposit amount for the next level. Your level is automatically upgraded when you meet the requirements.',
    category: 'upgrade'
  },
  {
    id: 4,
    question: 'What are the VIP benefits?',
    answer: 'VIP benefits include upgrade gifts, rebates, daily bonuses, weekly bonuses, and monthly bonuses. Higher VIP levels receive better rewards.',
    category: 'benefits'
  },
  {
    id: 5,
    question: 'When do I receive my bonuses?',
    answer: 'Daily bonuses are credited every day at 00:00 UTC, weekly bonuses every Monday, and monthly bonuses on the 1st of each month.',
    category: 'bonus'
  },
  {
    id: 6,
    question: 'Can I lose my VIP level?',
    answer: 'No, once you reach a VIP level, you cannot lose it. Your VIP level is permanent and based on your total deposit amount.',
    category: 'general'
  },
  {
    id: 7,
    question: 'Are VIP benefits stackable?',
    answer: 'Yes, all VIP benefits are stackable. You can receive multiple bonuses and rewards simultaneously.',
    category: 'benefits'
  },
  {
    id: 8,
    question: 'How do I check my VIP status?',
    answer: 'You can check your VIP status in the VIP Club section. It shows your current level, progress to the next level, and all available benefits.',
    category: 'general'
  }
];

export const getFaqByCategory = (category: FaqItem['category']) => {
  return faqData.filter(item => item.category === category);
};
