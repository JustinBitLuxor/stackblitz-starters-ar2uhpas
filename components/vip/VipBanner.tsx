'use client';
import Link from 'next/link';

export default function VipBanner() {
  return (
    <section className="relative h-40 overflow-hidden rounded-b-3xl">
      <img
        src="/images/vip/banner-bg.jpg"
        className="absolute inset-0 w-full h-full object-cover object-center"
        alt=""
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
        <h1 className="text-xl font-bold mb-1">Join the VIP Club</h1>
        <p className="text-[13px] opacity-80 mb-3">Cashback, mystery chests and more perks.</p>
        <Link
          href="/register"
          className="px-6 py-2 rounded-full bg-gradient-to-r from-[#FFA726] to-[#FF5722] font-semibold text-sm shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]"
        >
          Join Now
        </Link>
      </div>
    </section>
  );
}
