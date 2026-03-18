import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'WebCraft HR – Web stranice za restorane, apartmane i lokalne biznise u Hrvatskoj',
  description:
    'Pravimo moderne web stranice za restorane, apartmane i lokalne biznise u Hrvatskoj. Više rezervacija, više gostiju. Besplatni pregled!',
  keywords: 'web stranica hrvatska, web dizajn restoran, web stranica apartman, web dizajn kafić, website croatia',
  openGraph: {
    title: 'WebCraft HR – Web stranice koje donose goste',
    description: 'Moderna web stranica za vaš restoran ili apartman. Više rezervacija. Brza isporuka.',
    type: 'website',
    locale: 'hr_HR',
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
    <html lang="hr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
