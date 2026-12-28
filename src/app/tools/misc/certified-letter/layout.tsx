import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const PATH = '/tools/misc/certified-letter';

const description = '지급 요청이나 계약 관련 통지에 쓸 문서를 미리 보고 복사할 수 있습니다. 발송과 배달 확인은 우체국에서 별도로 진행합니다.';

export const metadata: Metadata = {
  title: '내용증명 작성 도우미',
  description,
  alternates: {
    canonical: `${BASE_URL}${PATH}`,
  },
  openGraph: {
    title: '내용증명 작성 도우미 | law-calc.kr',
    description,
    type: 'website',
    url: `${BASE_URL}${PATH}`,
    siteName: 'law-calc.kr',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '내용증명 작성 도우미 | law-calc.kr',
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ToolPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
