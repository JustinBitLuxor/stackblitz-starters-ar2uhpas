import '../app/globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import LayoutWithNav from '@/components/layout/LayoutWithNav';
import I18nProvider from '@/components/I18nProvider';
import { ThemeProvider } from '@/theme/ThemeProvider';
import ComplianceWrapper from '@/components/common/ComplianceWrapper';
import { VipProvider } from '@/contexts/VipContext';
import TawkToChat from '@/components/layout/TawkToChat';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'KING.VIP',
  description: 'Best Crypto Casino in the Philippines',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-black`}>
        <ThemeProvider>
          <VipProvider>
            <I18nProvider>
              <ComplianceWrapper>
                <LayoutWithNav>{children}</LayoutWithNav>
                <TawkToChat 
                  tawkToId="6891a367804e7019279e4238" 
                  tawkToKey="1j1secj2j"
                  enabled={true} // 设置为true以启用本地测试
                />
              </ComplianceWrapper>
            </I18nProvider>
          </VipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
