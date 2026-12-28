import type { Metadata } from 'next';
import Script from 'next/script';
import { Noto_Sans_KR, Noto_Serif_KR, JetBrains_Mono } from 'next/font/google';
import ComparisonState from '@/components/cases/ComparisonState';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics';
import './globals.css';
import './reading.css';
import './plan.css';

const serif = Noto_Serif_KR({weight:'700', variable:'--font-serif-kr', subsets:['latin'],display:'swap'});

const notoSans = Noto_Sans_KR({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-noto',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-mono-stack',
  display: 'swap',
});

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: '법률 계산기 55개 · 판례 해설과 비용 비교 | law-calc.kr',
    template: '%s | law-calc.kr',
  },
  description:
    '변호사보수, 소송비용, 퇴직금, 양육비, 상속세, 양도소득세 등 55개 법률 계산기를 무료로 이용하세요. 대한민국 법령 기준 참고용 계산.',
  keywords: [
    '법률계산기',
    '소송비용계산기',
    '퇴직금계산기',
    '양육비계산기',
    '상속세계산기',
    '무료법률도구',
  ],
  alternates: { canonical: BASE_URL },
  openGraph: {
    title: '법률 계산기 | 55개 무료 법률 도구',
    description: '소송비용, 퇴직금, 양육비, 상속세 등 55개 법률 계산기를 한곳에서.',
    type: 'website',
    url: BASE_URL,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'law-calc.kr 법률 계산기' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '법률 계산기 | 55개 무료 법률 도구',
    description: '대한민국 법령 기준 55개 무료 법률 계산기',
    images: ['/opengraph-image'],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
  },
  other: {
    'google-adsense-account': 'ca-pub-4876717805321792',
    'naver-site-verification': process.env.NEXT_PUBLIC_NAVER_VERIFICATION || '',
  },
  authors: [{ name: '개인 운영', url: 'https://law-calc.kr/about' }],
  creator: '개인 운영',
  publisher: '개인 운영',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${notoSans.variable} ${jetbrains.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4876717805321792"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--color-background)] text-[var(--color-foreground)] font-sans antialiased">
        <GoogleAnalytics />
        <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:p-3">본문으로 이동</a>
        <Header />
        <ComparisonState><main id="content" className="flex-1 relative z-10 pt-16">{children}</main></ComparisonState>
        <Footer />
      </body>
    </html>
  );
}
