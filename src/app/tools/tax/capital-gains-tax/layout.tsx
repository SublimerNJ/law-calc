import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/tax/capital-gains-tax';

export const metadata: Metadata = {
  title: "양도소득세 계산기",
  description: "취득일과 양도일, 취득가액과 양도가액을 계약서에서 확인하세요. 아래 주택 예시는 비과세 요건을 별도로 확인한 경우와 일반 과세의 차이를 보여 줍니다.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "양도소득세 계산기",
    description: "취득일과 양도일, 취득가액과 양도가액을 계약서에서 확인하세요. 아래 주택 예시는 비과세 요건을 별도로 확인한 경우와 일반 과세의 차이를 보여 줍니다.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "양도소득세 계산기",
    description: "취득일과 양도일, 취득가액과 양도가액을 계약서에서 확인하세요. 아래 주택 예시는 비과세 요건을 별도로 확인한 경우와 일반 과세의 차이를 보여 줍니다.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
