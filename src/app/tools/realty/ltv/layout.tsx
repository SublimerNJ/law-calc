import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/realty/ltv';

export const metadata: Metadata = {
  title: "LTV 계산기",
  description: "같은 집을 사더라도 매매가와 금융회사가 인정하는 담보가액이 다르면 LTV가 달라집니다. 상담에서 확인한 비율로 금액 차이를 비교해 보세요.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "LTV 계산기",
    description: "같은 집을 사더라도 매매가와 금융회사가 인정하는 담보가액이 다르면 LTV가 달라집니다. 상담에서 확인한 비율로 금액 차이를 비교해 보세요.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "LTV 계산기",
    description: "같은 집을 사더라도 매매가와 금융회사가 인정하는 담보가액이 다르면 LTV가 달라집니다. 상담에서 확인한 비율로 금액 차이를 비교해 보세요.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
