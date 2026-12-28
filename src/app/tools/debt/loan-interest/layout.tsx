import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/debt/loan-interest';

export const metadata: Metadata = {
  title: "대여금 이자 계산기",
  description: "이자제한법상 연 20% 상한을 적용하는 개인 간 금전대차를 가정합니다. 차용증과 실제 입금액을 대조한 뒤 기간별 이자를 확인하세요.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "대여금 이자 계산기",
    description: "이자제한법상 연 20% 상한을 적용하는 개인 간 금전대차를 가정합니다. 차용증과 실제 입금액을 대조한 뒤 기간별 이자를 확인하세요.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "대여금 이자 계산기",
    description: "이자제한법상 연 20% 상한을 적용하는 개인 간 금전대차를 가정합니다. 차용증과 실제 입금액을 대조한 뒤 기간별 이자를 확인하세요.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
