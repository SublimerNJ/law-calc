import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/traffic/drunk-driving';

const description = '운전 당시 측정된 혈중알코올농도를 기준으로 일반 규정과 10년 내 재위반의 법정형을 나란히 확인합니다. 사고 피해가 있다면 면허 처분에 영향을 주는 항목도 살펴봅니다.';

export const metadata: Metadata = {
  title: '음주운전 처벌 기준 확인',
  description,
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: '음주운전 처벌 기준 확인 | law-calc.kr',
    description,
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '음주운전 처벌 기준 확인 | law-calc.kr',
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
