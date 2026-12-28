import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/labor/dismissal-notice';

const description = '해고예고 기간이 30일 미만인지 확인하고, 월 통상임금과 소정근로시간으로 통상임금 30일분을 계산합니다. 예고 의무 예외는 아래에서 따로 확인하세요.';

export const metadata: Metadata = {
  title: '해고예고수당 계산기 - 무료 계산',
  description,
  keywords: ['해고예고수당', '해고예고 미이행', '해고예고 계산', '근로기준법 26조', '즉시해고 수당', '30일 해고예고', '해고 통보'],
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: '해고예고수당 계산기 | law-calc.kr',
    description,
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '해고예고수당 계산기 | law-calc.kr',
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
