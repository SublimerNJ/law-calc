import Link from 'next/link';
import { collections, casebook } from '@/lib/cases/casebook';
import Search from '@/components/cases/Search';

export const metadata = {
  title: '판례 해설과 계산 예시',
  description:
    '교통사고, 임금, 보증금, 재산분할 사건의 대법원 판단과 실제 증빙을 읽고 가상의 조건으로 금액 차이를 계산해 보세요.',
  alternates: { canonical: '/cases' },
};
export default function Cases() {
  return (
    <div className="wrap section-pad">
      <p className="kicker with-rule">판례 해설 · {casebook.length}건</p>
      <h1 className="display-title">
        법원은 무엇을 근거로
        <br />
        판단했을까요?
      </h1>
      <div className="max-w-lg mb-7">
        <Search />
      </div>
      <nav className="jump-links" aria-label="판례 분야">
        {collections.map((g) => (
          <a href={'#' + g.id} key={g.id}>
            {g.label}
          </a>
        ))}
      </nav>
      {collections.map((group) => (
        <section className="edition" key={group.id} id={group.id}>
          <h2>{group.label}</h2>
          <div className="reading-list">
            {group.notes.map((n) => (
              <Link href={'/cases/' + n.slug} key={n.slug}>
                <span className="byline">
                  {n.court} {n.docket}　{n.decided.replaceAll('-', '. ')}
                </span>
                <h3>{n.title}</h3>
                <p>{n.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
