import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/labor/annual-leave-pay';

export const metadata: Metadata = {
  title: '연차수당 계산기 - 무료 계산',
  description: '미사용 연차 일수와 월 통상임금으로 하루 8시간 기준 수당을 계산합니다. 1년 계약이 끝날 때 남은 휴가를 세는 방법도 확인하세요.',
  keywords: ['연차수당 계산', '미사용 연차', '연차유급휴가 수당', '연차 발생 기준', '근로기준법 60조', '연차 소멸', '연차 청구'],
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: '연차수당 계산기 | law-calc.kr',
    description: '미사용 연차 일수와 월 통상임금으로 하루 8시간 기준 수당을 계산합니다. 1년 계약이 끝날 때 남은 휴가를 세는 방법도 확인하세요.',
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '연차수당 계산기 | law-calc.kr',
    description: '미사용 연차 일수와 월 통상임금으로 하루 8시간 기준 수당을 계산합니다. 1년 계약이 끝날 때 남은 휴가를 세는 방법도 확인하세요.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
