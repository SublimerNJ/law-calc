import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/labor/shutdown-allowance';

const description = '사용자 귀책사유로 하루 전체를 휴업했을 때 평균임금 70%와 통상임금을 비교합니다. 노동위원회가 승인한 비율이 있으면 별도로 계산할 수 있습니다.';

export const metadata: Metadata = {
  title: '휴업수당 계산기 - 무료 계산',
  description,
  keywords: ['휴업수당 계산', '사용자 귀책 휴업', '근로기준법 46조', '휴업수당 평균임금 70%', '공장 휴업 수당', '경영상 휴업 수당', '휴업수당 지급 기준'],
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: '휴업수당 계산기 | law-calc.kr',
    description,
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '휴업수당 계산기 | law-calc.kr',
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
