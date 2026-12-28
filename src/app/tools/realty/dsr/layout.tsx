import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/realty/dsr';

export const metadata: Metadata = {
  title: "DSR 계산기",
  description: "대출별 월 상환액을 모아 1년 동안 소득 중 얼마가 원리금으로 나가는지 확인합니다. 상환 계획이 바뀌면 금액을 바꿔 비교해 보세요.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "DSR 계산기",
    description: "대출별 월 상환액을 모아 1년 동안 소득 중 얼마가 원리금으로 나가는지 확인합니다. 상환 계획이 바뀌면 금액을 바꿔 비교해 보세요.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "DSR 계산기",
    description: "대출별 월 상환액을 모아 1년 동안 소득 중 얼마가 원리금으로 나가는지 확인합니다. 상환 계획이 바뀌면 금액을 바꿔 비교해 보세요.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
