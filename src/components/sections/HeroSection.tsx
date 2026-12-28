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
            내가 받을 돈과 부담할 비용을 계산하고, 판결에서 어떤 조건이 금액을 바꿨는지 확인하세요.
          </p>
          <Search />
          <div className="shortcuts">
            <Link href="/tools/damages/lost-income">일실수입</Link>
            <Link href="/tools/labor/severance-pay">퇴직금</Link>
            <Link href="/tools/court/attorney-fee">변호사보수</Link>
            <Link href="/tools/realty/deposit-return">전세금 반환</Link>
          </div>
        </div>
        <QuickCompare />
      </div>
    </section>
  );
}
