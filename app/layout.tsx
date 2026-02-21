import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Borbi Enterprises',
  description: 'Borbi Enterprises - Multi-Arm Business Suite',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
  openGraph: {
    title: 'Borbi Enterprises',
    description: 'Borbi Enterprises - Multi-Arm Business Suite',
    type: 'website',
  },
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
        <meta name="theme-color" content="#0D1B2A" />
      </head>
      <body className="bg-ivory text-charcoal">
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
