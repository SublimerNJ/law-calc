import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/court/civil-mediation';

export const metadata: Metadata = {
  title: '민사조정 비용 계산기 - 무료 계산',
  description: '서면으로 민사조정을 신청할 때의 수수료와 송달료를 계산하고, 같은 금액을 바로 1심 소송으로 청구할 때와 비교합니다.',
  keywords: ['민사조정 비용', '조정신청 인지대', '민사조정법', '분쟁해결 비용', '조정 vs 소송', '조정 성립 효력', '법원 조정'],
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: '민사조정 비용 계산기 | law-calc.kr',
    description: '서면으로 민사조정을 신청할 때의 수수료와 송달료를 계산하고, 같은 금액을 바로 1심 소송으로 청구할 때와 비교합니다.',
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '민사조정 비용 계산기 | law-calc.kr',
    description: '서면으로 민사조정을 신청할 때의 수수료와 송달료를 계산하고, 같은 금액을 바로 1심 소송으로 청구할 때와 비교합니다.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
