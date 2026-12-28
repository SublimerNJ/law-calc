import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/tax/rent-tax-credit';

export const metadata: Metadata = {
  title: "월세 세액공제 계산기",
  description: "계약서와 이체 내역을 준비하세요. 연중 이사했다면 실제 납부한 달만 반영할 수 있습니다. 총급여와 종합소득금액 기준은 서로 다릅니다.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "월세 세액공제 계산기",
    description: "계약서와 이체 내역을 준비하세요. 연중 이사했다면 실제 납부한 달만 반영할 수 있습니다. 총급여와 종합소득금액 기준은 서로 다릅니다.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "월세 세액공제 계산기",
    description: "계약서와 이체 내역을 준비하세요. 연중 이사했다면 실제 납부한 달만 반영할 수 있습니다. 총급여와 종합소득금액 기준은 서로 다릅니다.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
