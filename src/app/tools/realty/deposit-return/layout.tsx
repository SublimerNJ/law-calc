import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/realty/deposit-return';

export const metadata: Metadata = {
  title: "임대차 보증금 반환 계산기",
  description: "집주인이 보증금 일부만 돌려줬다면 그날을 기준으로 계산을 나누세요. 이자 부담이 시작되는 시점은 계약 종료와 주택 인도 경위를 함께 살펴야 합니다.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "임대차 보증금 반환 계산기",
    description: "집주인이 보증금 일부만 돌려줬다면 그날을 기준으로 계산을 나누세요. 이자 부담이 시작되는 시점은 계약 종료와 주택 인도 경위를 함께 살펴야 합니다.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "임대차 보증금 반환 계산기",
    description: "집주인이 보증금 일부만 돌려줬다면 그날을 기준으로 계산을 나누세요. 이자 부담이 시작되는 시점은 계약 종료와 주택 인도 경위를 함께 살펴야 합니다.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
