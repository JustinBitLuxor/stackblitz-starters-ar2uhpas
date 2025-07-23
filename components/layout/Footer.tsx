// components/layout/Footer.tsx

import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-[#F9FAFB] pt-6 pb-10 text-xs text-[#6B7280] border-t border-[#E5E7EB] px-4">
      <div className="max-w-md mx-auto text-center">
        {/* Logo & 合规标识 */}
        <div className="mb-4">
          <Image src="/logo.svg" alt="KING.VIP" width={120} height={32} className="mx-auto" />
          <p className="mt-2">© 2025 KING.VIP All rights reserved.</p>
        </div>

        {/* 支付方式图标 */}
        <div className="flex justify-center flex-wrap gap-2 mb-4">
          {['visa', 'mastercard', 'gcash', 'grabpay', 'tron'].map(icon => (
            <Image key={icon} src={`/payments/${icon}.svg`} alt={icon} width={32} height={20} />
          ))}
        </div>

        {/* 链接 */}
        <div className="flex justify-center flex-wrap gap-x-4 gap-y-2 text-[#A259FF] font-medium">
          <a href="/responsible" className="hover:underline">Responsible Gaming</a>
          <a href="/terms" className="hover:underline">Terms</a>
          <a href="/privacy" className="hover:underline">Privacy</a>
          <a href="/support" className="hover:underline">Support</a>
        </div>

        {/* PAGCOR 合规说明 */}
        <div className="mt-6 text-[10px] leading-relaxed text-[#9CA3AF]">
          <p>This website is licensed and regulated by PAGCOR for users in the Philippines. Play responsibly.</p>
          <p>18+ only. Gambling involves risk. Please play within your means.</p>
        </div>
      </div>
    </footer>
  );
}
