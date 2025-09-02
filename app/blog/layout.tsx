import { ReactNode } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Blog',
    template: '%s | Blog',
  },
  description: 'Discover the latest articles, insights, and stories from our blog.',
};

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <section>
      {children}
    </section>
  );
}