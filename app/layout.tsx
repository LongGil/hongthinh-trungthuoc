import type {Metadata} from 'next';
import {Playfair_Display, Plus_Jakarta_Sans, Cormorant_Garamond} from 'next/font/google';
import weddingConfig from '@/src/weddingConfig';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-playfair',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-jakarta',
});

const cormorant = Cormorant_Garamond({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-cormorant',
});

// Lấy toàn bộ dữ liệu hoàn toàn tự động từ weddingConfig (không dùng dữ liệu cứng)
const groomName = weddingConfig.couple.groom.name;
const brideName = weddingConfig.couple.bride.name;
const coupleNames = `${groomName} & ${brideName}`;

const metaTitle = weddingConfig.meta?.title || `💍 Thiệp Cưới · ${coupleNames}`;
const metaDescription =
  weddingConfig.meta?.description ||
  `Trân trọng kính mời quý khách đến chung vui cùng gia đình chúng tôi trong ngày trọng đại của ${coupleNames}.`;

const heroImage = weddingConfig.couple.heroImage;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://trungthuoc-hongthinh.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: metaTitle,
  description: metaDescription,
  applicationName: `Thiệp Cưới ${coupleNames}`,
  authors: [{name: coupleNames}],
  keywords: [
    'thiệp cưới',
    'thiệp mời cưới',
    'wedding invitation',
    groomName,
    brideName,
    coupleNames,
    weddingConfig.couple.groom.fullName,
    weddingConfig.couple.bride.fullName,
  ],
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: siteUrl,
    title: metaTitle,
    description: metaDescription,
    siteName: `Thiệp Cưới ${coupleNames}`,
    images: [
      {
        url: heroImage,
        width: 1200,
        height: 630,
        alt: `Thiệp Cưới ${coupleNames}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: metaTitle,
    description: metaDescription,
    images: [heroImage],
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="vi" className={`${playfair.variable} ${jakarta.variable} ${cormorant.variable}`}>
      <body className="antialiased bg-[#FFFDF9] text-[#4A3B3E] font-sans selection:bg-[#E8C5C8] selection:text-[#4A3B3E] min-h-screen" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
