import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/court/lawsuit-cost';

export const metadata: Metadata = {
  title: '소송비용 계산기 - 무료 계산',
  description: '민사 금전 청구 1건의 소가와 심급을 기준으로 종이 접수와 전자 제출의 인지액, 송달료 예납액을 비교합니다.',
  keywords: ['소송비용 계산', '인지대 계산', '송달료 계산', '전자소송 인지세 할인', '소액사건 인지대', '민사소송 비용', '법원 수수료'],
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: '소송비용 계산기 | law-calc.kr',
    description: '민사 금전 청구 1건의 소가와 심급을 기준으로 종이 접수와 전자 제출의 인지액, 송달료 예납액을 비교합니다.',
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '소송비용 계산기 | law-calc.kr',
    description: '민사 금전 청구 1건의 소가와 심급을 기준으로 종이 접수와 전자 제출의 인지액, 송달료 예납액을 비교합니다.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
