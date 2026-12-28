import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/tax/comprehensive-property-tax';

export const metadata: Metadata = {
  title: "주택분 종합부동산세 계산기",
  description: "개인 보유 주택 1~2채를 대상으로 일반 공제와 1세대 1주택 공제의 차이를 비교합니다. 재산세와 실제 고지액은 따로 확인해야 합니다.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "주택분 종합부동산세 계산기",
    description: "개인 보유 주택 1~2채를 대상으로 일반 공제와 1세대 1주택 공제의 차이를 비교합니다. 재산세와 실제 고지액은 따로 확인해야 합니다.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "주택분 종합부동산세 계산기",
    description: "개인 보유 주택 1~2채를 대상으로 일반 공제와 1세대 1주택 공제의 차이를 비교합니다. 재산세와 실제 고지액은 따로 확인해야 합니다.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
