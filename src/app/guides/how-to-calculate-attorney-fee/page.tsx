import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { guides } from '@/lib/guides';

const { title, description, category } = guides.find(guide => guide.id === 'how-to-calculate-attorney-fee')!;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://law-calc.kr/guides/how-to-calculate-attorney-fee' },
};

export default function AttorneyFeeGuide() {
  return (
    <GuideShell
      title={title}
      category={category}
      datePublished="2026-04-08"
      dateModified="2026-12-28"
      description={description}
      path="/guides/how-to-calculate-attorney-fee"
      toolHref="/tools/court/attorney-fee"
      toolLabel="변호사보수 산입 계산기 열기"
    >
      <p>
        대여금 5,000만 원을 청구한 원고가 착수금 300만 원을 냈습니다. 승소하면 200만 원을 더 주기로 했고 그 조건도 충족했습니다.
        1심 판결에서 피고가 소송비용을 전부 부담하도록 했다면 원고가 비용에 넣어 계산할 변호사보수는
        <strong> 440만 원</strong>입니다. 일반 민사 본안 사건에 별도 감액·증액이 없다고 가정한 예입니다.
      </p>
      <h2>송금 내역과 위임계약서를 함께 보는 이유</h2>
      <p>
        법원은 의뢰인이 이미 냈거나 계약에 따라 지급할 의무가 생긴 보수를 확인합니다.
        성공보수 지급일이 다음 달이어도 지금 지급의무가 생겼다면 계산에 넣을 수 있습니다.
        반대로 계약서가 전부 승소를 조건으로 정했는데 일부만 이겼다면, 계약상 일부 승소 조항을 먼저 읽어야 합니다.
      </p>
      <p>
        <Link className="text-teal-800 underline" href="/cases/unpaid-attorney-fee">대법원 2021마7301 결정 해설</Link>에서는
        소송비용을 청구할 권리를 변호사에게 넘기는 약정이 문제 됐습니다. 대법원은 돈을 치르는 방식과 보수를 지급할 의무가 생겼는지를 구분했습니다.
        의뢰인이 제출한 영수증 액수를 그대로 인정한 결정은 아닙니다.
      </p>
      <h2>소가 5,000만 원에 별표를 적용하면</h2>
      <p>
        2,000만 원까지의 기준액은 200만 원입니다. 나머지 3,000만 원에 8%를 곱한 240만 원을 더합니다.
        이 합계와 해당 심급에서 지급했거나 지급할 보수 중 작은 쪽을 택합니다.
      </p>
      <ul>
        <li>지급의무가 착수금 300만 원에 그치면 기준액보다 작으므로 300만 원을 넣습니다.</li>
        <li>성공보수를 합친 500만 원을 부담하면 기준액인 440만 원을 넣습니다. 나머지 60만 원은 이 예에서 상대방에게 청구할 소송비용에 포함되지 않습니다.</li>
      </ul>
      <p>
        같은 소가라도 무변론 판결이나 이행권고결정 등 규칙 제5조의 경우에는 별표 금액의 절반인 220만 원을 기준으로 삼습니다.
        규칙 제6조에 따른 법원의 재량 감액이나 당사자 신청에 따른 증액은 별도입니다.
        항소심까지 갔다면 <a className="text-teal-800 underline" href="https://law.go.kr/precInfoP.do?precSeq=184489">불복한 범위</a>와
        항소심 보수 약정을 다시 확인합니다. 예컨대 2,000만 원만 다투는 항소심의 별표 금액은 200만 원입니다.
      </p>
      <h2>일부 승소하면 양쪽 비용을 어떻게 상계하나요?</h2>
      <p>
        이번에는 판결 주문에서 원고가 비용의 40%, 피고가 60%를 부담하도록 정했다고 가정합니다.
        청구액 중 인용된 비율을 임의로 쓰면 안 됩니다. 법원이 양쪽 비용을 함께 심리했고,
        원고의 산입 보수는 440만 원, 피고는 300만 원이라고 하겠습니다. 인지와 송달료 등은 잠시 뺍니다.
      </p>
      <ol>
        <li>피고가 원고에게 부담할 금액은 440만 원 × 60%로 264만 원입니다.</li>
        <li>원고가 피고에게 부담할 금액은 300만 원 × 40%로 120만 원입니다.</li>
        <li>두 금액을 상계하면 피고가 원고에게 줄 돈은 <strong>144만 원</strong>입니다.</li>
      </ol>
      <p>
        아래 계산기에 원고 쪽 자료만 넣으면 첫 줄의 264만 원까지만 확인할 수 있습니다.
        상대방이 법원에서 정한 기간에 자료를 내지 않아 신청인 비용만 결정하는 경우에는 위와 같은 상계를 하지 않습니다.
        이때 상대방도 따로 비용 확정을 신청할 수 있습니다.
      </p>
      <h2>판결문에 부담 비율만 있다면</h2>
      <p>
        비용 부담에 관한 재판이 확정되거나 집행력을 갖게 되면 제1심 법원에 소송비용액 확정을 신청할 수 있습니다.
        비용계산서와 그 등본, 비용액을 소명할 서면을 냅니다. 자료는 심급별로 묶고 각 금액 옆에 근거 서류를 표시하세요.
      </p>
      <ul>
        <li>판결문과 확정증명 등에서 부담 주체와 비율, 확정 여부를 확인합니다.</li>
        <li>계약서의 성공 조건, 보수 정산서, 영수증과 이체 기록을 맞춰 이미 낸 돈과 남은 돈의 중복을 막습니다.</li>
        <li>인지와 송달료는 납입·환급 내역을, 감정료는 법원의 사용·정산 자료를 확인해 비용계산서에 따로 적습니다.</li>
      </ul>
      <h2>계산과 신청의 근거</h2>
      <ul className="text-teal-800 underline">
        <li><a href="https://www.law.go.kr/법령/민사소송법/제101조">민사소송법 제101조 일부 패소</a> · <a href="https://www.law.go.kr/법령/민사소송법/제109조">제109조 변호사보수</a></li>
        <li><a href="https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1032308157">민사소송법 제110~112조 비용액 확정과 상계</a></li>
        <li><a href="https://www.law.go.kr/LSW/lsInfoP.do?lsId=005866">변호사보수의 소송비용 산입에 관한 규칙</a> · <a href="https://www.law.go.kr/LSW/flDownload.do?gubun=&amp;flSeq=91732731&amp;bylClsCd=110201">소가 구간별 별표 원문(PDF)</a></li>
        <li><a href="https://www.law.go.kr/LSW/precInfoP.do?precSeq=232999">대법원 2022년 4월 8일 자 2021마7301 결정 전문</a></li>
      </ul>
    </GuideShell>
  );
}
