import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/tax/comprehensive-income-tax';

export const metadata: Metadata = {
  title: "종합소득세 계산기",
  description: "프리랜서라면 입금액과 필요경비를 뺀 소득금액부터 구분하세요. 원천징수 내역은 산출세액을 확인한 뒤 납부세액과 대조할 때 씁니다.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "종합소득세 계산기",
    description: "프리랜서라면 입금액과 필요경비를 뺀 소득금액부터 구분하세요. 원천징수 내역은 산출세액을 확인한 뒤 납부세액과 대조할 때 씁니다.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "종합소득세 계산기",
    description: "프리랜서라면 입금액과 필요경비를 뺀 소득금액부터 구분하세요. 원천징수 내역은 산출세액을 확인한 뒤 납부세액과 대조할 때 씁니다.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
