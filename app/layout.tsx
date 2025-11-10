import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Shree ? Marathi Voice Assistant',
  description: 'Calm, confident Marathi voice companion for motivation and habits.',
  icons: [{ rel: 'icon', url: '/favicon.ico' }]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mr">
      <body>{children}</body>
    </html>
  );
}
