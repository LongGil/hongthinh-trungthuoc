import type {Metadata} from 'next';
import {Playfair_Display, Plus_Jakarta_Sans, Cormorant_Garamond} from 'next/font/google';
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

export const metadata: Metadata = {
  title: 'Thiệp Cưới Cao Cấp - Atelier Romance | Trung Thuộc & Hồng Thịnh',
  description: 'Thiệp mời cưới cao cấp chuẩn Mobile-First phong cách báo chí nghệ thuật với giao diện sang trọng, mở thiệp nghệ thuật, countdown, chuyện tình yêu, album ảnh và RSVP.',
  openGraph: {
    title: 'Thiệp Cưới Cao Cấp - Trung Thuộc & Hồng Thịnh',
    description: 'Trân trọng kính mời quý khách tham dự lễ thành hôn của chúng tôi.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thiệp Cưới Cao Cấp - Trung Thuộc & Hồng Thịnh',
    description: 'Trân trọng kính mời quý khách tham dự lễ thành hôn của chúng tôi.',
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
