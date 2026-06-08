import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from './providers';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aether Status Board | Ops Control Center',
  description:
    'Real-time operational dashboard for Project Aether — a distributed agent orchestration mesh. Monitor service health, token velocity, and session activity.',
  keywords: ['aether', 'ops', 'dashboard', 'telemetry', 'orchestration', 'monitoring'],
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({
  children,
}: RootLayoutProps): React.ReactElement {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <body className="min-h-screen bg-[#0a0a0f] font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
