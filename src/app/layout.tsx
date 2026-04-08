import type { Metadata } from 'next';
import { Newsreader, Inter } from 'next/font/google';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import './globals.css';

const newsreader = Newsreader({
  variable: '--font-newsreader',
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://pompon.com.au'),
  title: {
    default: 'Yann Pompon',
    template: '%s | Yann Pompon',
  },
  description: 'A philosophy of observation. Writing on craft, curation, and the quiet art of seeing.',
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: 'https://pompon.com.au',
    siteName: 'Yann Pompon',
    title: 'Yann Pompon',
    description: 'A philosophy of observation. Writing on craft, curation, and the quiet art of seeing.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yann Pompon',
    description: 'A philosophy of observation. Writing on craft, curation, and the quiet art of seeing.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
