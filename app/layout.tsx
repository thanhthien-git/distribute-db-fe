import RootLayoutClient from '@/components/RootLayoutClient';
import './globals.css';

export const metadata = {
  title: 'QLSV Admin',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: "'Inter', sans-serif" }}>
        <RootLayoutClient>{children}</RootLayoutClient>
      </body>
    </html>
  );
}