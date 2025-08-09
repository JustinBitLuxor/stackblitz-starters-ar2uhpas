import { NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';
import { ReactNode } from 'react';
import { getMessages } from 'next-intl/server';
import { Inter, Poppins } from 'next/font/google';
import LayoutWithNav from '@/components/layout/LayoutWithNav';

import { ThemeProvider } from '@/theme/ThemeProvider';
import ComplianceWrapper from '@/components/common/ComplianceWrapper';
import { VipProvider } from '@/contexts/VipProviderNew';
import { GameLaunchProvider } from '@/contexts/GameLaunchContext';
import AuthProviderNew from '@/contexts/AuthProviderNew';
import TawkToChat from '@/components/layout/TawkToChat';
import '../globals.css';

const inter = Inter({ subsets: ['latin'] });
const poppins = Poppins({ 
  weight: ['500', '600', '700', '800'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: 'KING.VIP',
  description: 'Best Crypto Casino in the Philippines',
};

export default async function LocaleLayout({
  children, params
}:{ children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const messages = await getMessages({ locale });
  if (!messages) notFound();
  
  return (
    <html lang={locale} className="">
      <body className={`${poppins.className}`}>
        <ThemeProvider>
          <NextIntlClientProvider messages={messages}>
            <AuthProviderNew>
              <VipProvider>
                <GameLaunchProvider>
                  <ComplianceWrapper>
                    <LayoutWithNav>{children}</LayoutWithNav>
                    <TawkToChat 
                      tawkToId="6891a367804e7019279e4238" 
                      tawkToKey="1j1secj2j"
                      enabled={true}
                    />
                  </ComplianceWrapper>
                </GameLaunchProvider>
              </VipProvider>
            </AuthProviderNew>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}