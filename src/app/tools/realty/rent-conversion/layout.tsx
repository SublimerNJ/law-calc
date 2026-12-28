import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/realty/rent-conversion';

export const metadata: Metadata = {
  title: "전월세 전환율 계산기",
  description: "두 계약 조건을 같은 연간 전환율로 비교합니다. 보증금의 일부를 월세로 바꿀 때와 월세를 전세로 환산할 때의 방향을 먼저 선택하세요.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "전월세 전환율 계산기",
    description: "두 계약 조건을 같은 연간 전환율로 비교합니다. 보증금의 일부를 월세로 바꿀 때와 월세를 전세로 환산할 때의 방향을 먼저 선택하세요.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "전월세 전환율 계산기",
    description: "두 계약 조건을 같은 연간 전환율로 비교합니다. 보증금의 일부를 월세로 바꿀 때와 월세를 전세로 환산할 때의 방향을 먼저 선택하세요.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
