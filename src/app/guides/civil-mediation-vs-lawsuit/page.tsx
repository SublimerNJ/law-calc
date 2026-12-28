import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { civilCost, SERVICE_FEE_UNIT } from '@/lib/calc/court-cost';
import { guides } from '@/lib/guides';

const { title, description, category } = guides.find(guide => guide.id === 'civil-mediation-vs-lawsuit')!;

export const metadata: Metadata = {
  title,
  description,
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
      title={title}
      category={category}
      datePublished="2026-04-08"
      dateModified="2026-12-28"
      description={description}
      path="/guides/civil-mediation-vs-lawsuit"
      toolHref="/tools/court/civil-mediation"
      toolLabel="민사조정 비용 계산기 열기"
    >
      <p>
        2,000만 원을 빌려 간 지인이 빚은 인정하면서 매달 조금씩 갚겠다고 합니다.
        이때 민사조정을 신청하면 서면 접수 비용은 <strong>{won(mediation.total)}</strong>입니다.
        바로 소액소송을 낼 때보다 {won(lawsuit.total - mediation.total)} 적게 내지만,
        조정이 성립하지 않아 소송으로 이어지면 인지액을 더 내야 합니다.
      </p>
      <h2>같은 2,000만 원을 청구할 때의 접수 비용</h2>
      <p>채권자와 채무자 각 1명, 원금만 청구하는 서면 접수를 가정했습니다. 각 절차의 이름을 누르면 같은 산식으로 본인의 금액을 계산할 수 있습니다.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-right text-sm whitespace-nowrap">
          <caption className="sr-only">2,000만 원 서면 청구 시 당사자 2명의 절차별 접수 비용</caption>
          <thead><tr><th scope="col" className="text-left">절차</th><th scope="col">인지·수수료</th><th scope="col">송달료 예납</th><th scope="col">접수 합계</th></tr></thead>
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
      <h2>조정이나 지급명령에서 소송으로 넘어가면</h2>
      <p>
        법원이 조정을 하지 않기로 결정하거나, 조정 불성립으로 사건을 끝내거나, 조정을 갈음하는 결정에 기간 내 이의가 들어오면
        조정을 신청한 때에 소를 제기한 것으로 봅니다. 원금 2,000만 원 전부가 소송으로 넘어갔다고 하겠습니다.
        소장 인지액 {won(lawsuit.stamp)}에서 이미 낸 {won(mediation.stamp)}을 빼면 추가 인지액은 <strong>{won(lawsuit.stamp - mediation.stamp)}</strong>입니다.
      </p>
      <p>
        지급명령에 대해 채무자가 전액에 적법하게 이의해도 이 예에서는 인지 차액이 같습니다.
        다만 2,000만 원 중 500만 원에만 이의했다면 소송으로 넘어가는 범위도 500만 원입니다. 전액 기준 차액을 그대로 내지 마세요.
        송달료 역시 실제로 쓴 금액과 잔액에 따라 추가 납부액이 달라집니다. 법원의 보정 안내와 예납 내역을 대조하세요.
      </p>
      <h2>상대가 다투는 부분에 따라 달라지는 선택</h2>
      <ul>
        <li><strong>분할 상환을 원할 때</strong> 첫 회에 500만 원을 받고 다음 달부터 매월 150만 원씩 10회 받으면 원금과 맞습니다. 이자를 따로 받을지와 입금이 늦어질 때 어떻게 할지도 정합니다.</li>
        <li><strong>연락은 없지만 송달할 주소를 알 때</strong> 지급명령을 검토할 수 있습니다. 국내에서 공시송달 없이 송달할 수 있어야 합니다. 채무자가 송달받은 날부터 2주 안에 적법하게 이의하면 그 범위에서 소송으로 넘어갑니다.</li>
        <li><strong>빌린 사실 자체를 다툴 때</strong> 송금 내역과 차용증, 돈의 성격을 확인할 수 있는 대화를 날짜순으로 맞춰 보세요. 1심 소송을 택할 때도 같은 자료가 필요합니다.</li>
      </ul>
      <h2>월 상환금이 한 번 밀리면 얼마를 청구할 수 있을까요?</h2>
      <p>
        첫 500만 원에 이어 월 150만 원씩 세 번 더 받았다면 받은 원금은 950만 원, 미상환 원금은 1,050만 원입니다.
        다음 회차에 입금이 없을 때 그달 150만 원만 지급기한이 지난 것인지, 남은 1,050만 원까지 한꺼번에 갚기로 했는지는
        합의 문구에 달려 있습니다. 몇 회를 연체하면 나머지 원금도 즉시 갚아야 하는지, 일부만 입금했을 때도 해당하는지 조서에 구체적으로 적으세요.
      </p>
      <p>
        합의한 내용이 조서에 적혀 조정이 성립하면 재판상 화해와 같은 효력이 있습니다.
        법원이 별도로 조정을 갈음하는 결정을 했다면 조서 정본을 송달받은 날부터 2주 이내에 이의를 신청할 수 있습니다.
        기간 안에 이의가 없으면 이 결정도 재판상 화해와 같은 효력을 갖습니다.
      </p>
      <h2>접수할 때 낸 비용은 마지막에 누가 부담할까요?</h2>
      <p>
        조정이 성립하면 별도 합의가 없는 한 각자 비용을 부담합니다. 소송으로 이어지면 조정절차 비용은 소송비용의 일부가 됩니다.
        신청을 취하해 소송으로 넘어가지 않고 끝날 때도 비용 문제가 남습니다.
        <a href="https://www.law.go.kr/판례/(2020마7330)" className="text-teal-800 underline">대법원 2020마7330 결정</a>은
        이때도 법원이 비용 부담과 금액을 정할 수 있고 상대방의 변호사보수도 포함될 수 있다고 봤습니다.
        구체적인 금액은 <Link className="text-teal-800 underline" href="/guides/how-to-calculate-attorney-fee">보수 약정과 규칙상 산입 기준</Link>을 함께 살펴야 합니다.
      </p>
      <h2>계산 근거와 적용 범위</h2>
      <p>전자 제출 감액과 변호사보수, 감정료, 집행 비용은 표에서 제외했습니다. 가사조정과 이미 소송 중인 사건의 조정 회부에도 이 표를 적용하지 않습니다.</p>
      <ul className="text-teal-800 underline">
        <li><a href="https://www.law.go.kr/법령/민사소송등인지법/제2조">민사소송 등 인지법 제2조 소장 인지액</a> · <a href="https://www.law.go.kr/법령/민사소송등인지법/제7조">제7조 지급명령</a></li>
        <li><a href="https://www.law.go.kr/법령/민사조정규칙/제3조">민사조정규칙 제3조 수수료</a> · <a href="https://www.law.go.kr/법령/민사조정법/제36조">민사조정법 제36조 소송 이행</a></li>
        <li><a href="https://www.law.go.kr/법령/민사조정법/제29조">조정 성립의 효력</a> · <a href="https://www.law.go.kr/법령/민사조정법/제34조">조정을 갈음하는 결정에 대한 이의</a></li>
        <li><a href="https://www.law.go.kr/법령/민사조정법/제37조">민사조정법 제37조 절차비용</a> · <a href="https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&amp;lsJoLnkSeq=1032308109">민사소송법 제462~474조 지급명령과 이의</a></li>
        <li><a href="https://www.law.go.kr/LSW/flDownload.do?flSeq=162015281&amp;bylClsCd=200201">송달료 예납 횟수 별표 1 (한글 파일)</a> · <a href="https://www.scourt.go.kr/portal/dcboard/DcNewsViewAction.work?cbub_code=000600&amp;gubun=41&amp;pageIndex=1&amp;seqnum=20986">법원 송달료 변경 공지</a></li>
      </ul>
    </GuideShell>
  );
}
