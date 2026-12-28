import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/tax/vat';

export const metadata: Metadata = {
  title: "부가가치세 계산기",
  description: "견적서에서 부가세가 포함된 합계와 공급가액을 구분해 입력하세요. 한 건의 영수증을 나누는 방식과 여러 건의 매출·매입을 합산하는 방식이 있습니다.",
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: "부가가치세 계산기",
    description: "견적서에서 부가세가 포함된 합계와 공급가액을 구분해 입력하세요. 한 건의 영수증을 나누는 방식과 여러 건의 매출·매입을 합산하는 방식이 있습니다.",
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: "부가가치세 계산기",
    description: "견적서에서 부가세가 포함된 합계와 공급가액을 구분해 입력하세요. 한 건의 영수증을 나누는 방식과 여러 건의 매출·매입을 합산하는 방식이 있습니다.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
