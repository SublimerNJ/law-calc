import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/traffic/fine-penalty';

const description = '일반 구역 승용차의 위반 유형별 금액을 비교하거나 고지서의 과태료 원금을 입력합니다. 사전통지서에 명시된 20% 감경과 기한이 지난 뒤의 가산금은 구분해 계산합니다.';

export const metadata: Metadata = {
  title: '교통 범칙금·과태료 계산기',
  description,
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: '교통 범칙금·과태료 계산기 | law-calc.kr',
    description,
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '교통 범칙금·과태료 계산기 | law-calc.kr',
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
