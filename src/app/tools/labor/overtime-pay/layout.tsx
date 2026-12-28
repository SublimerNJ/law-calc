import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/labor/overtime-pay';

const description = '월 통상임금으로 연장·야간·휴일 수당을 계산합니다. 휴일별로 8시간 초과분을 나누고 야간 가산과 수당별 계산 내역을 보여 줍니다.';

export const metadata: Metadata = {
  title: '연장근로수당 계산기 - 무료 계산',
  description,
  keywords: ['연장근로수당', '야간근로수당', '휴일근로수당', '통상임금 계산', '근로기준법 56조', '시간외 수당', '초과근무 수당'],
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: '연장근로수당 계산기 | law-calc.kr',
    description,
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '연장근로수당 계산기 | law-calc.kr',
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
