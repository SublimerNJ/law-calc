import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/realty/subscription-score';

export const metadata: Metadata = {
  title: "청약가점 계산기",
  description: "입주자 모집공고일 기준으로 무주택기간, 인정되는 부양가족 수, 본인 통장 가입기간을 골라 점수를 비교하세요.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "청약가점 계산기",
    description: "입주자 모집공고일 기준으로 무주택기간, 인정되는 부양가족 수, 본인 통장 가입기간을 골라 점수를 비교하세요.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "청약가점 계산기",
    description: "입주자 모집공고일 기준으로 무주택기간, 인정되는 부양가족 수, 본인 통장 가입기간을 골라 점수를 비교하세요.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
