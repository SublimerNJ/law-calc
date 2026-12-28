import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/debt/late-payment';

export const metadata: Metadata = {
  title: "지연손해금 계산기",
  description: "소장 송달 등으로 이율이 달라졌다면 각 구간을 따로 계산하세요. 같은 원금에 여러 이율을 동시에 더하지 않습니다.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "지연손해금 계산기",
    description: "소장 송달 등으로 이율이 달라졌다면 각 구간을 따로 계산하세요. 같은 원금에 여러 이율을 동시에 더하지 않습니다.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "지연손해금 계산기",
    description: "소장 송달 등으로 이율이 달라졌다면 각 구간을 따로 계산하세요. 같은 원금에 여러 이율을 동시에 더하지 않습니다.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
