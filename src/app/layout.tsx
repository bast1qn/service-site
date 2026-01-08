import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Bastian Giersch | Professional IT Solutions',
    template: '%s | Bastian Giersch',
  },
  description:
    '18-year-old Fachinformatiker offering 6 professional IT services: Game Server Hosting, Web Development, Python Automation, Discord Bots, Minecraft Plugins, Linux Deployment. Clean code, reliable infrastructure.',
  keywords: [
    'IT services',
    'web development',
    'game server hosting',
    'python automation',
    'discord bots',
    'minecraft plugins',
    'linux deployment',
    'Bastian Giersch',
    'Fachinformatiker',
  ],
  authors: [{ name: 'Bastian Giersch' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Bastian Giersch IT Solutions',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen pt-16 md:pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
