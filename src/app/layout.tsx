import type { Metadata } from 'next';
import React from 'react';
import { StoreProvider } from '../context/StoreContext';
import { StoreShell } from '../components/StoreShell';
import './globals.css';

export const metadata: Metadata = {
  title: 'Vaibhai Saj — Traditional Maharashtrian Heritage Jewellery',
  description:
    'Traditional Maharashtrian heritage jewellery in gold-plated and silver-plated finishes for weddings, festivals, and everyday heirloom elegance.',
  openGraph: {
    title: 'Vaibhai Saj — Traditional Maharashtrian Heritage Jewellery',
    description:
      'Traditional Maharashtrian heritage jewellery in gold-plated and silver-plated finishes for weddings, festivals, and everyday heirloom elegance.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    icon: '/assets/aistudio/image_096f030f.png',
    apple: '/assets/aistudio/image_096f030f.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+Devanagari:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#F8F7F4] text-[#241A1C] antialiased selection:bg-[#550000] selection:text-[#F8F7F4]">
        <StoreProvider>
          <StoreShell>{children}</StoreShell>
        </StoreProvider>
      </body>
    </html>
  );
}
