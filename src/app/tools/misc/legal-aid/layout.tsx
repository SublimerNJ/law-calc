import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/misc/legal-aid';

const description = '2026년 가구원 수별 기준 중위소득의 125%와 가구 월소득을 비교합니다. 상담만 필요하면 소득을 입력하지 않고 안내를 볼 수 있습니다.';

export const metadata: Metadata = {
  title: '법률구조 소득 기준 확인',
  description,
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: '법률구조 소득 기준 확인 | law-calc.kr',
    description,
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '법률구조 소득 기준 확인 | law-calc.kr',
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
