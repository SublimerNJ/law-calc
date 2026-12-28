import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/tax/acquisition-tax';

export const metadata: Metadata = {
  title: "취득세 계산기",
  description: "매수할 주택을 포함한 주택 수, 취득일의 지역 구분과 면적을 먼저 확인하세요. 취득가액이 같아도 이 조건에 따라 납부할 세목이 달라집니다.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "취득세 계산기",
    description: "매수할 주택을 포함한 주택 수, 취득일의 지역 구분과 면적을 먼저 확인하세요. 취득가액이 같아도 이 조건에 따라 납부할 세목이 달라집니다.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "취득세 계산기",
    description: "매수할 주택을 포함한 주택 수, 취득일의 지역 구분과 면적을 먼저 확인하세요. 취득가액이 같아도 이 조건에 따라 납부할 세목이 달라집니다.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
