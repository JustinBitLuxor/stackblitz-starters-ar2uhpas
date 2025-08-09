'use client';
import Link from 'next/link';

export default function BottomCTA() {
  return (
    <section className="px-4 mt-8">
      <div className="card flex items-center justify-between p-4">
        <p className="text-sm font-medium text-purple-700">
          Ready to unlock VIP perks?
        </p>
        <Link
          href="/rewards"
          className="btn-cta px-5 py-2 rounded-full text-sm font-semibold"
        >
          View Rewards
        </Link>
      </div>
    </section>
  );
}
