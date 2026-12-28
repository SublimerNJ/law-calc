import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/misc/statute-of-limitations';

const description = '일반채권, 상사채권, 임금, 불법행위 손해배상, 어음·수표 등 청구권별 기간을 비교합니다. 토요일과 공휴일에 따른 연장, 시효 중단과 정지는 결과에 반영하지 않습니다.';

export const metadata: Metadata = {
  title: '소멸시효 계산기',
  description,
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: '소멸시효 계산기 | law-calc.kr',
    description,
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '소멸시효 계산기 | law-calc.kr',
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
