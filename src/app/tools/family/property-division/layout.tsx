import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/family/property-division';

export const metadata: Metadata = {
  title: '재산분할 계산기 - 무료 계산',
  description: '부부가 분할 대상으로 정한 순재산에 가정한 비율을 적용해 청구인 몫을 구하고, 이미 청구인 명의로 가진 금액을 뺍니다.',
  keywords: ['재산분할 계산', '이혼 재산분할', '재산분할 비율', '혼인 중 재산', '특유재산 재산분할', '민법 839조', '이혼 재산'],
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: '재산분할 계산기 | law-calc.kr',
    description: '부부가 분할 대상으로 정한 순재산에 가정한 비율을 적용해 청구인 몫을 구하고, 이미 청구인 명의로 가진 금액을 뺍니다.',
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '재산분할 계산기 | law-calc.kr',
    description: '부부가 분할 대상으로 정한 순재산에 가정한 비율을 적용해 청구인 몫을 구하고, 이미 청구인 명의로 가진 금액을 뺍니다.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
