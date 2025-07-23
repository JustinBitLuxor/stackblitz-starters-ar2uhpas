// components/home/LuckyMission.tsx
'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';

const items = [
  {
    key: 'checkin',
    icon: '/icons/checkin.png',
    title: 'Daily Check-In',
    desc: 'Earn ₱580 bonus',
    link: '/mission',
  },
  {
    key: 'luckyspin',
    icon: '/icons/spin.png',
    title: 'Lucky Spin',
    desc: 'Win up to ₱20M',
    link: '/lucky',
  },
  {
    key: 'vip',
    icon: '/icons/vip.png',
    title: 'VIP Club',
    desc: 'Exclusive cashback',
    link: '/vip',
  },
];

export default function LuckyMission() {
  const router = useRouter();

  return (
    <section className="w-full px-4 mt-5">
      <div className="bg-[#fefcff] rounded-2xl shadow border border-[#f4e8ff] px-4 py-4">
        <div className="grid grid-cols-3 gap-3 text-center">
          {items.map((item) => (
            <motion.div
              key={item.key}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push(item.link)}
              className="cursor-pointer"
            >
              <div className="relative w-12 h-12 mx-auto mb-2">
                <Image src={item.icon} alt={item.title} fill className="object-contain" />
              </div>
              <div className="text-sm font-bold text-[#232A36]">{item.title}</div>
              <div className="text-[10px] text-[#A259FF] font-medium">{item.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
