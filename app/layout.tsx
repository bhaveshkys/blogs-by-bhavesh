import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Your Site Title',
  description: 'Your site description',
  metadataBase: new URL('http://localhost:3000'),
  keywords: 'blog, articles, insights, next.js, strapi, typescript',
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Modern Blog - Latest Articles & Insights',
    description: 'Discover the latest articles, insights, and stories from our blog.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Modern Blog - Latest Articles & Insights',
    description: 'Discover the latest articles, insights, and stories from our blog.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}