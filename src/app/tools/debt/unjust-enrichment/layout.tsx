import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/debt/unjust-enrichment';

export const metadata: Metadata = {
  title: "부당이득 반환 계산기",
  description: "돈을 받은 때와 법률상 원인이 없음을 알게 된 때가 다를 수 있습니다. 수익자의 인식과 남아 있는 이익을 확인해 해당 구간만 계산하세요.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "부당이득 반환 계산기",
    description: "돈을 받은 때와 법률상 원인이 없음을 알게 된 때가 다를 수 있습니다. 수익자의 인식과 남아 있는 이익을 확인해 해당 구간만 계산하세요.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "부당이득 반환 계산기",
    description: "돈을 받은 때와 법률상 원인이 없음을 알게 된 때가 다를 수 있습니다. 수익자의 인식과 남아 있는 이익을 확인해 해당 구간만 계산하세요.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
