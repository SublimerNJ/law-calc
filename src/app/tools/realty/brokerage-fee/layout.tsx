import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/realty/brokerage-fee';

export const metadata: Metadata = {
  title: "중개보수 계산기",
  description: "중개사가 제시한 금액을 확인하려면 먼저 거래 유형을 고르세요. 월세는 보증금과 월 차임을 합산하는 과정에서 적용 구간이 바뀔 수 있습니다.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "중개보수 계산기",
    description: "중개사가 제시한 금액을 확인하려면 먼저 거래 유형을 고르세요. 월세는 보증금과 월 차임을 합산하는 과정에서 적용 구간이 바뀔 수 있습니다.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "중개보수 계산기",
    description: "중개사가 제시한 금액을 확인하려면 먼저 거래 유형을 고르세요. 월세는 보증금과 월 차임을 합산하는 과정에서 적용 구간이 바뀔 수 있습니다.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
