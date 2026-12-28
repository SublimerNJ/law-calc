import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/family/inheritance-order';

export const metadata: Metadata = {
  title: '상속순위·법정상속분 판별기 - 무료 계산',
  description: '배우자, 자녀와 가까운 직계존속 등의 가족관계를 바탕으로 법정상속 순서를 보여 줍니다. 먼저 사망한 자녀 1명의 몫을 그 손자녀끼리 나누는 경우도 확인할 수 있습니다.',
  keywords: ['상속순위 확인', '법정상속분', '상속인 순위', '배우자 상속분', '대습상속', '민법 1000조', '상속 계산'],
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: '상속순위·법정상속분 판별기 | law-calc.kr',
    description: '배우자, 자녀와 가까운 직계존속 등의 가족관계를 바탕으로 법정상속 순서를 보여 줍니다. 먼저 사망한 자녀 1명의 몫을 그 손자녀끼리 나누는 경우도 확인할 수 있습니다.',
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '상속순위·법정상속분 판별기 | law-calc.kr',
    description: '배우자, 자녀와 가까운 직계존속 등의 가족관계를 바탕으로 법정상속 순서를 보여 줍니다. 먼저 사망한 자녀 1명의 몫을 그 손자녀끼리 나누는 경우도 확인할 수 있습니다.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
