import type { Metadata } from 'next';
import './globals.css';
import { PortfolioProvider } from '../components/PortfolioContext';
import { SiteShell } from '../components/SiteShell';

export const metadata: Metadata = {
  title: 'Ahmed Abu Bakar | Creative Developer & Portfolio',
  description: 'Creative Developer based in Dhaka, Bangladesh. Designing and building structured digital interfaces.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;900&family=JetBrains+Mono:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <PortfolioProvider>
          <SiteShell>{children}</SiteShell>
        </PortfolioProvider>
      </body>
    </html>
  );
}
