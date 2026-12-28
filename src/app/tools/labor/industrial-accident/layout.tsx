import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/labor/industrial-accident';

const description = '2026년 기준으로 산재 휴업급여, 장해등급별 연금·일시금과 치유 후 전문간병인 간병급여를 계산합니다. 요양비와 유족급여는 다루지 않습니다.';

export const metadata: Metadata = {
  title: '산재보험급여 계산기 - 무료 계산',
  description,
  keywords: ['산재보험급여 계산', '산재 장해등급 보상금', '휴업급여 계산', '산재보험법', '업무상 재해 보상', '산재 간병급여', '근로복지공단'],
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: '산재보험급여 계산기 | law-calc.kr',
    description,
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '산재보험급여 계산기 | law-calc.kr',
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
