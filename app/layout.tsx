import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'KING.VIP',
  description: 'Best Crypto Casino in the Philippines',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
