import Link from 'next/link';
import { QuickCompare } from '../cases/Comparison';
import Search from '../cases/Search';

export default function HeroSection() {
  return (
    <section className="mast">
      <div className="wrap mast-grid">
        <div>
          <p className="kicker with-rule">생활 법률 계산기</p>
          <h1>
            돈과 권리의 문제,
            <br />
            <em>숫자로</em> 풀어보세요.
          </h1>
          <p className="mast-copy">
            받을 돈과 부담할 비용을 비교하세요. 판결의 근거를 읽고, 계산한 내역은 PDF로 남길 수 있습니다.
          </p>
          <Search />
          <div className="shortcuts">
            <Link href="/tools/damages/lost-income">일실수입</Link>
            <Link href="/tools/labor/severance-pay">퇴직금</Link>
            <Link href="/plan/lawsuit">소송 실익</Link>
            <Link href="/plan/deposit">전세금 반환</Link>
          </div>
        </div>
        <QuickCompare />
      </div>
    </section>
  );
}
