import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/family/inheritance-tax';

export const metadata: Metadata = {
  title: '상속세 간편 계산기 - 무료 계산',
  description: '거주자의 상속재산에서 채무·공과금, 직접 장례비와 일괄공제를 뺀 뒤 5단계 세율을 적용합니다. 배우자와 공동상속하는 경우 최소 배우자공제 5억 원을 선택할 수 있습니다.',
  keywords: ['상속세 계산', '상속세율', '배우자 상속공제', '상속세법'],
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: '상속세 간편 계산기 | law-calc.kr',
    description: '거주자의 상속재산에서 채무·공과금, 직접 장례비와 일괄공제를 뺀 뒤 5단계 세율을 적용합니다. 배우자와 공동상속하는 경우 최소 배우자공제 5억 원을 선택할 수 있습니다.',
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '상속세 간편 계산기 | law-calc.kr',
    description: '거주자의 상속재산에서 채무·공과금, 직접 장례비와 일괄공제를 뺀 뒤 5단계 세율을 적용합니다. 배우자와 공동상속하는 경우 최소 배우자공제 5억 원을 선택할 수 있습니다.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
