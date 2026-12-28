import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/tax/securities-tax';

export const metadata: Metadata = {
  title: "증권거래세 계산기",
  description: "증권사 거래내역에서 매도 시장과 수수료 차감 전 거래대금을 확인하세요. 매매차익이 같은 경우에도 거래대금에 따라 세금이 달라집니다.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "증권거래세 계산기",
    description: "증권사 거래내역에서 매도 시장과 수수료 차감 전 거래대금을 확인하세요. 매매차익이 같은 경우에도 거래대금에 따라 세금이 달라집니다.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "증권거래세 계산기",
    description: "증권사 거래내역에서 매도 시장과 수수료 차감 전 거래대금을 확인하세요. 매매차익이 같은 경우에도 거래대금에 따라 세금이 달라집니다.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
