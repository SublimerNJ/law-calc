import { Comparison } from '@/components/cases/Comparison';
import { scenarioIds, scenarios } from '@/lib/cases/compare';
import Actions from '@/components/cases/Actions';

export const metadata = {
  title: '비용 비교표 | 소송·주택 매수·근로수당·일실수입',
  description:
    '한 번 입력한 금액으로 절차별 법원 비용, 주택 면적에 따른 세금과 중개보수, 근로 시간대별 수당 및 두 일실수입 산식을 비교하세요.',
  alternates: { canonical: '/compare' },
};
export default function ComparePage() {
  return (
    <div className="wrap section-pad">
      <div className="kicker">조건별 비교</div>
      <h1 className="display-title">
        한 가지 조건을 바꾸면
        <br />
        얼마나 달라질까요?
      </h1>
      <p className="intro-copy">
        금액을 바꾸면 같은 기준으로 모든 항목이 다시 계산됩니다. 숫자를 지우고 원 단위로 입력해 보세요.
      </p>
      <div className="mt-6 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] gap-10">
        <div className="mb-7 print:hidden">
          <aside className="sticky top-24">
            <nav aria-label="비교 항목" className="index-links">
              {scenarioIds.map((id, i) => (
                <a key={id} href={'#' + id}>
                  <span>0{i + 1}</span> {scenarios[id].label}
                </a>
              ))}
            </nav>
            <Actions />
          </aside>
        </div>
        <div>
          {scenarioIds.map((id, i) => (
            <article id={id} key={id} className="comparison-sheet">
              <p className="kicker">
                0{i + 1} &nbsp; {scenarios[id].label}
              </p>
              <h2 className="text-[1.4rem] leading-snug tracking-tight font-bold mt-2 mb-3">
                {scenarios[id].title}
              </h2>
              <Comparison id={id} />
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
