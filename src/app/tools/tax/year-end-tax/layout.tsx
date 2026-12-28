import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/tax/year-end-tax';

export const metadata: Metadata = {
  title: "연말정산 계산기",
  description: "원천징수영수증의 총급여와 미리 낸 소득세를 준비하세요. 공제 항목 하나만 바꿔 전후의 결정세액을 비교하면 실제로 세금이 얼마나 줄었는지 알 수 있습니다.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "연말정산 계산기",
    description: "원천징수영수증의 총급여와 미리 낸 소득세를 준비하세요. 공제 항목 하나만 바꿔 전후의 결정세액을 비교하면 실제로 세금이 얼마나 줄었는지 알 수 있습니다.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "연말정산 계산기",
    description: "원천징수영수증의 총급여와 미리 낸 소득세를 준비하세요. 공제 항목 하나만 바꿔 전후의 결정세액을 비교하면 실제로 세금이 얼마나 줄었는지 알 수 있습니다.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
