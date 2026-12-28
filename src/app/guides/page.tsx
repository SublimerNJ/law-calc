import Link from 'next/link';
import { guides } from '@/lib/guides';

export const metadata = {
  title: '실무 가이드 | 분쟁과 정산 준비',
  description: '임금, 소송, 보증금, 세금 신고를 준비할 때 확인할 순서와 자료를 숫자 예시로 설명합니다.',
  alternates: { canonical: '/guides' },
};
export default function GuidesPage() {
  return (
    <div className="wrap section-pad">
      <p className="kicker with-rule">실무 가이드 · {guides.length}편</p>
      <h1 className="display-title">계산한 뒤에 할 일</h1>
      <p className="intro-copy">기한부터 증빙까지, 실제로 서류를 준비하는 순서에 따라 읽어보세요.</p>
      <nav className="jump-links mt-7" aria-label="가이드 주제">
        {[...new Set(guides.map((g) => g.category))].map((label) => (
          <a key={label} href={'#' + guides.find((g) => g.category === label)!.id}>
            {label}
          </a>
        ))}
      </nav>
      <div className="reading-list mt-10">
        {[...guides]
          .sort((a, b) => a.category.localeCompare(b.category, 'ko'))
          .map((g) => (
            <Link key={g.id} id={g.id} href={'/guides/' + g.id}>
              <span className="byline">{g.category}　2026. 12. 28. 수정</span>
              <h2>{g.title}</h2>
              <p>{g.description}</p>
            </Link>
          ))}
      </div>
    </div>
  );
}
