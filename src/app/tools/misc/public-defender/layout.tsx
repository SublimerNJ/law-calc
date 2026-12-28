import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/misc/public-defender';

const description = '형사소송법 제33조의 직권 선정 사유와 피고인의 청구, 권리보호를 위한 선정 절차를 상황별로 살펴봅니다. 소득이나 재산의 일률적인 상한선으로 자격을 판정하지 않습니다.';

export const metadata: Metadata = {
  title: '국선변호인 선정 요건 확인',
  description,
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: '국선변호인 선정 요건 확인 | law-calc.kr',
    description,
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '국선변호인 선정 요건 확인 | law-calc.kr',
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
