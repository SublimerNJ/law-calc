import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/damages/lost-income';

const description = '부상으로 일을 전혀 못 한 기간과 이후 노동능력상실률을 나눠 계산합니다. 같은 월소득과 피해자 과실비율로 호프만식과 라이프니츠식의 일실수입 차이를 확인하세요.';

export const metadata: Metadata = {
  title: '일실수입 계산기 | 호프만식·라이프니츠식 비교',
  description,
  keywords: ['일실수입 계산기', '손해배상 일실수입', '호프만 계수', '라이프니츠 계수', '노동능력상실률', '가동연령 65세'],
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: '일실수입 계산기 | law-calc.kr',
    description,
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '일실수입 계산기 | law-calc.kr',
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
