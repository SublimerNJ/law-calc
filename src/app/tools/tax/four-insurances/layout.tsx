import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/tax/four-insurances';

export const metadata: Metadata = {
  title: "4대보험료 계산기",
  description: "2026년 하반기 일반 직장가입자 기준으로 급여명세서의 공제 항목을 비교합니다. 보수월액과 국민연금 기준소득월액이 실제 월급과 다를 수 있습니다.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "4대보험료 계산기",
    description: "2026년 하반기 일반 직장가입자 기준으로 급여명세서의 공제 항목을 비교합니다. 보수월액과 국민연금 기준소득월액이 실제 월급과 다를 수 있습니다.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "4대보험료 계산기",
    description: "2026년 하반기 일반 직장가입자 기준으로 급여명세서의 공제 항목을 비교합니다. 보수월액과 국민연금 기준소득월액이 실제 월급과 다를 수 있습니다.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
