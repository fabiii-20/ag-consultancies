import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AG Consultancies | Tech & SEO',
  description: 'Technical consulting service for modern brands. Strategic technical consultation to optimize operations, architect scalable systems, and drive digital transformation.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
