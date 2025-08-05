'use client';
import Link from 'next/link';

export default function BottomCTA() {
  return (
    <section className="px-4 mt-8">
      <div className="rounded-2xl bg-white shadow-md flex items-center justify-between p-4">
        <p className="text-sm font-medium text-purple-700">
          Ready to unlock VIP perks?
        </p>
        <Link
          href="/rewards"
          className="px-5 py-2 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white text-sm font-semibold shadow"
        >
          View Rewards
        </Link>
      </div>
    </section>
  );
}
