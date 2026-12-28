import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { civilCost, SERVICE_FEE_UNIT } from '@/lib/calc/court-cost';

export const metadata: Metadata = {
  title: '민사조정과 소송 비용 비교 | 대여금 2,000만 원 사례',
  description: '같은 대여금 2,000만 원을 민사조정, 지급명령, 소액소송으로 청구할 때의 접수 비용과 소송으로 넘어간 뒤의 인지 차액을 비교합니다.',
  alternates: { canonical: 'https://law-calc.kr/guides/civil-mediation-vs-lawsuit' },
};

export default function CivilMediationGuide() {
  const claim = 20_000_000;
  const lawsuit = civilCost(claim, 2, 1);
  const mediation = civilCost(claim, 2, 'civil-mediation');
  const order = civilCost(claim, 2, 'payment-order');
  const won = (value: number) => value.toLocaleString('ko-KR') + '원';

  return (
    <GuideShell
      title="민사조정과 정식 소송의 차이점 및 비용 비교"
      category="소송/법원"
      ctaBgClass="bg-teal-800 hover:bg-teal-900"
      datePublished="2026-04-08"
      dateModified="2026-12-28"
      description={metadata.description!}
      path="/guides/civil-mediation-vs-lawsuit"
      toolHref="/tools/court/civil-mediation"
      toolLabel="민사조정 비용 계산기 열기"
    >
      <p>
        지인에게 빌려준 2,000만 원을 돌려받으려 합니다. 상대가 빚은 인정하지만 매달 조금씩 갚고 싶다고 합니다.
        원금을 다투는 상황과 달리 두 사람이 정해야 할 것은 첫 입금일, 매달 갚을 액수, 약속을 지키지 못했을 때의 처리입니다.
        이때 민사조정을 신청하면 얼마를 준비해야 할까요?
      </p>
      <h2>같은 2,000만 원을 청구할 때의 접수 비용</h2>
      <p>채권자와 채무자 각 1명, 원금만 청구하는 서면 접수를 가정했습니다. 각 절차의 이름을 누르면 같은 산식으로 본인의 금액을 계산할 수 있습니다.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-right text-sm whitespace-nowrap">
          <thead><tr><th className="text-left">절차</th><th>인지·수수료</th><th>송달료</th><th>합계</th></tr></thead>
          <tbody>
            {[
              { label: '민사조정', path: 'civil-mediation', cost: mediation },
              { label: '지급명령', path: 'payment-order', cost: order },
              { label: '소액소송', path: 'lawsuit-cost', cost: lawsuit },
            ].map(({ label, path, cost }) => (
              <tr key={path}>
                <th scope="row" className="text-left py-3"><Link className="text-teal-800 underline" href={`/tools/court/${path}`}>{label}</Link></th>
                <td>{won(cost.stamp)}</td><td>{won(cost.service)}</td><td className="font-semibold">{won(cost.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        소장 인지액은 2,000만 원 × 0.45% + 5,000원으로 {won(lawsuit.stamp)}입니다.
        조정 수수료와 지급명령 인지는 각각 그 10분의 1입니다. 두 절차의 합계가 다른 이유는
        송달료를 1명당 조정은 {mediation.rounds}회분, 지급명령은 {order.rounds}회분 미리 내기 때문입니다.
        소액사건은 {lawsuit.rounds}회분입니다. 2026년 7월 1일부터 e-Post 적용 사건의 1회 기준은 {won(SERVICE_FEE_UNIT)}입니다.
      </p>
      <h2>조정이 끝내 성립하지 않으면 얼마나 더 내나요?</h2>
      <p>
        신청한 금액을 그대로 유지하고 조정 불성립으로 소송에 넘어가면 조정을 신청한 때에 소를 제기한 것으로 봅니다.
        소장 인지액 {won(lawsuit.stamp)}에서 이미 낸 {won(mediation.stamp)}을 빼면 추가 인지액은 <strong>{won(lawsuit.stamp - mediation.stamp)}</strong>입니다.
        송달료는 이미 쓴 금액과 남은 잔액에 따라 추가 납부액이 달라지므로 두 행의 송달료 차액을 그대로 입금하지 마세요.
        법원의 보정 안내를 확인하세요.
      </p>
      <h2>상대가 다투는 부분에 따라 달라지는 선택</h2>
      <ul>
        <li><strong>분할 상환을 원할 때</strong> 조정에서 첫 회 500만 원과 이후 10회에 걸친 월 150만 원 지급안을 제시할 수 있습니다. 합계가 원금과 맞는지 확인하고 지급일과 지연 시 처리도 협의합니다.</li>
        <li><strong>연락은 없지만 송달할 주소를 알 때</strong> 지급명령을 검토할 수 있습니다. 국내에서 공시송달 없이 송달할 수 있어야 합니다. 채무자가 송달받은 날부터 2주 안에 적법하게 이의하면 그 범위에서 소송으로 넘어갑니다.</li>
        <li><strong>빌린 사실 자체를 다툴 때</strong> 송금 내역과 차용증, 돈의 성격을 확인할 수 있는 대화를 날짜순으로 맞춰 보세요. 1심 소송을 택할 때도 같은 자료가 필요합니다.</li>
      </ul>
      <h2>조정조서를 읽을 때 확인할 내용</h2>
      <p>
        합의한 내용이 조서에 적혀 조정이 성립하면 재판상 화해와 같은 효력이 있습니다.
        원금과 이자를 따로 적었는지, 각 회차의 지급일과 납부액이 분명한지 확인하세요.
        법원이 조정을 갈음하는 결정을 했다면 결정 조서 정본을 송달받은 날부터 2주 이내에 이의를 신청할 수 있습니다.
      </p>
      <h2>계산 근거와 적용 범위</h2>
      <p>전자 제출 감액과 변호사보수, 감정료, 집행 비용은 표에서 제외했습니다. 가사조정과 이미 소송 중인 사건의 조정 회부에도 이 표를 적용하지 않습니다.</p>
      <ul className="text-teal-800 underline">
        <li><a href="https://www.law.go.kr/법령/민사소송등인지법/제2조">민사소송 등 인지법 제2조 소장 인지액</a> · <a href="https://www.law.go.kr/법령/민사소송등인지법/제7조">제7조 지급명령</a></li>
        <li><a href="https://www.law.go.kr/법령/민사조정규칙/제3조">민사조정규칙 제3조 수수료</a> · <a href="https://www.law.go.kr/법령/민사조정법/제36조">민사조정법 제36조 소송 이행</a></li>
        <li><a href="https://www.law.go.kr/법령/민사조정법/제29조">조정 성립의 효력</a> · <a href="https://www.law.go.kr/법령/민사조정법/제34조">조정을 갈음하는 결정에 대한 이의</a></li>
        <li><a href="https://www.law.go.kr/법령/민사소송법/제462조">지급명령 신청 요건</a> · <a href="https://www.law.go.kr/법령/민사소송법/제470조">지급명령에 대한 이의</a></li>
        <li><a href="https://www.law.go.kr/LSW/flDownload.do?flSeq=162015281&amp;bylClsCd=200201">송달료 예납 횟수 별표 1 (한글 파일)</a> · <a href="https://www.scourt.go.kr/portal/dcboard/DcNewsViewAction.work?cbub_code=000600&amp;gubun=41&amp;pageIndex=1&amp;seqnum=20986">법원 송달료 변경 공지</a></li>
      </ul>
    </GuideShell>
  );
}
