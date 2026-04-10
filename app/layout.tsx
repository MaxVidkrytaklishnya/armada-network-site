import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Armada Network — Ministering in Ukraine Since 1993',
  description:
    'Dale Armstrong and Armada Network — preaching faith, healing, and the resurrection life of Jesus in Ukraine for more than thirty years.',
  openGraph: {
    title: 'Armada Network — Ministering in Ukraine Since 1993',
    description:
      'Standing with Ukrainian pastors who are feeding the flock and holding their ground. Join the partnership.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
