import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/realty/dti';

export const metadata: Metadata = {
  title: "DTI 계산기",
  description: "다른 대출이 있다면 상환 예정표에서 원금과 이자를 나눠 보세요. 아래에서는 주택담보대출 외의 빚에 대해 이자만 반영합니다.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "DTI 계산기",
    description: "다른 대출이 있다면 상환 예정표에서 원금과 이자를 나눠 보세요. 아래에서는 주택담보대출 외의 빚에 대해 이자만 반영합니다.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "DTI 계산기",
    description: "다른 대출이 있다면 상환 예정표에서 원금과 이자를 나눠 보세요. 아래에서는 주택담보대출 외의 빚에 대해 이자만 반영합니다.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
