import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/labor/severance-pay';

export const metadata: Metadata = {
  title: '퇴직금 계산기 - 무료 계산',
  description: '직전 3개월 평균임금과 1일 통상임금을 비교해 세전 퇴직금을 계산합니다. 계속근로기간 1년 이상과 4주 평균 주 소정근로시간 15시간 이상 여부를 먼저 확인하세요.',
  keywords: ['퇴직금 계산', '평균임금 계산', '퇴직금 산정', '퇴직금 지급 기준', '근로자퇴직급여보장법', '1년 퇴직금', '퇴직금 청구'],
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: '퇴직금 계산기 | law-calc.kr',
    description: '직전 3개월 평균임금과 1일 통상임금을 비교해 세전 퇴직금을 계산합니다. 계속근로기간 1년 이상과 4주 평균 주 소정근로시간 15시간 이상 여부를 먼저 확인하세요.',
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '퇴직금 계산기 | law-calc.kr',
    description: '직전 3개월 평균임금과 1일 통상임금을 비교해 세전 퇴직금을 계산합니다. 계속근로기간 1년 이상과 4주 평균 주 소정근로시간 15시간 이상 여부를 먼저 확인하세요.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
