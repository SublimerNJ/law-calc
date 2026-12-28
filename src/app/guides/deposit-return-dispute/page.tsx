import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { guides } from '@/lib/guides';

const { title, description, category } = guides.find(guide => guide.id === 'deposit-return-dispute')!;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://law-calc.kr/guides/deposit-return-dispute' },
};

export default function DepositReturnGuide() {
  return (
    <GuideShell
      title={title}
      category={category}
      datePublished="2026-04-08"
      dateModified="2026-12-28"
      description={description}
      path="/guides/deposit-return-dispute"
      toolHref="/tools/realty/deposit-return"
      toolLabel="남은 보증금과 지연손해금 계산하기"
    >
      <p>
        새집 잔금일이 다가오는데 집주인이 다음 세입자가 들어오는 날에 전세금을 주겠다고 합니다.
        이사 전에 <strong>계약이 실제로 끝나는 날, 임차권등기를 마친 날, 집을 넘기는 날</strong>을 각각 확인하세요.
        세 날짜는 보증금을 돌려받을 권리를 지키고 지연손해금을 계산할 때 서로 다른 역할을 합니다.
      </p>
      <h2>계약서에 적힌 만기일에 끝나는지 확인하세요</h2>
      <p>
        계약서 원본과 갱신 계약서, 임대인에게 보낸 문자와 답장을 시간순으로 놓습니다.
        만기에 나갈 계획이라면 임차인이 기간이 끝나기 2개월 전까지 갱신하지 않겠다는 뜻을 알렸는지 확인합니다.
        묵시적으로 갱신된 계약은 임차인이 언제든 해지를 통지할 수 있고, 임대인이 통지를 받은 날부터 3개월이 지나면 효력이 생깁니다.
        별도로 종료일에 합의했다면 그 날짜를 확인할 수 있는 자료를 챙기세요.
      </p>
      <p>
        내용증명에는 임대주택 주소, 계약 종료 근거와 날짜, 보증금과 미반환액, 인도 가능한 일시와 반환 계좌를 적습니다.
        보낸 문서 사본에 배달증명이나 상대방 답신을 함께 보관하세요. 통지가 도달한 날과 실제 집을 넘길 수 있게 된 날은 다를 수 있습니다.
      </p>
      <h2>이사해야 한다면 등기부에서 완료 여부를 확인하세요</h2>
      <p>
        주택 임대차가 끝났는데 보증금이 남아 있다면 주택 소재지 관할 법원에 임차권등기명령을 신청할 수 있습니다.
        이미 확보한 대항력과 우선변제권은 명령에 따른 <strong>임차권등기가 실제로 끝난 뒤</strong>에 집을 비우거나 전입을 옮겨도 유지됩니다.
        신청 접수증이나 결정문만 보고 일정을 정하면 그 사이에 권리를 잃을 수 있습니다. 등기사항증명서에서 해당 주택의 등기 내용을 확인하세요.
      </p>
      <p>
        집주인이 등기부터 지워 달라고 한다면 어떤 근거로 등기했는지 살펴보세요.
        <a className="text-teal-800 underline" href="https://www.law.go.kr/LSW/precInfoP.do?precSeq=193797">대법원 2005다4529 판결</a>은
        주택임대차보호법상 명령에 따른 등기의 경우 보증금을 먼저 돌려줘야 한다고 봤습니다.
        반면 <a className="text-teal-800 underline" href="https://www.law.go.kr/LSW/precInfoP.do?mode=0&amp;precSeq=599787">대법원 2024다261989 판결</a>은
        민법 제621조에 따른 등기에서는 별도 약정이 없으면 등기 말소와 보증금 반환을 동시에 해야 한다고 판단했습니다.
      </p>
      <h2>열쇠를 언제 누구에게 건넸나요?</h2>
      <p>
        임대인의 보증금 반환과 임차인의 주택 인도는 원칙적으로 동시에 이행합니다.
        계약이 끝난 뒤에도 집에 계속 살았거나 임대인이 열쇠를 받지 않았다면, 짐을 언제 뺐고 언제부터 집을 넘길 수 있었는지 확인해야 합니다.
        빈집 사진, 열쇠 인수증, 인도 약속을 잡은 대화와 거절 답변을 남기세요. 인도가 이뤄지지 않았다면 실제로 이행할 준비를 갖춰 제공했는지가 쟁점이 될 수 있습니다.
      </p>
      <p>
        반환보증에 가입했다면 보증기관의 이행청구 기한과 서류도 바로 확인하세요.
        <Link className="text-teal-800 underline" href="/cases/deposit-guarantee-handover">주택도시보증공사를 상대로 한 대법원 사건</Link>에서는
        보증금을 지급할 의무가 인정됐어도 주택을 인도하거나 인도를 제공한 기록이 부족해 지연손해금만 다시 심리하게 됐습니다.
      </p>
      <h2>1억 원 중 4,000만 원을 먼저 받았다면</h2>
      <p>
        가령 집을 3월 31일에 넘겼고 4월 1일부터 임대인이 지체책임을 진다고 가정합니다.
        양쪽이 4월 30일 입금액 4,000만 원을 전부 원금에서 빼고 지연손해금은 별도 정산하기로 했습니다.
        5월 10일에는 남은 원금 6,000만 원을 받았습니다. 연 5% 단리, 1년 365일로 각 입금일까지 계산해 구간별로 원 미만을 버립니다.
      </p>
      <ol>
        <li>4월 1~30일은 1억 원 × 5% × 30일 ÷ 365일로 410,958원입니다.</li>
        <li>5월 1~10일은 6,000만 원 × 5% × 10일 ÷ 365일로 82,191원입니다.</li>
        <li>두 기간의 지연손해금은 <strong>493,149원</strong>입니다. 아래 계산기에서 각 구간의 지연이자만 더하면 됩니다.</li>
      </ol>
      <p>
        1억 원 전체를 40일로 입력하면 547,945원이 나와 이미 받은 원금에도 이자가 붙습니다.
        실제 합의가 없다면 입금액을 비용·이자·원금 중 어디에 먼저 충당할지 민법 제479조 등을 확인하세요.
        약정이나 특별법에 따라 이율이 달라지면 같은 원금이라도 적용 기간을 다시 나눠야 합니다.
      </p>
      <h2>반환 일정과 공제액 중 무엇이 쟁점인가요?</h2>
      <ul>
        <li>금액은 합의했고 날짜만 남았다면 <Link className="text-teal-800 underline" href="/guides/civil-mediation-vs-lawsuit">민사조정</Link>에서 반환 일시, 계좌, 열쇠 인도와 비용 부담을 구체적으로 정할 수 있습니다.</li>
        <li>금전 청구이고 국내에서 공시송달 없이 송달할 수 있다면 <Link className="text-teal-800 underline" href="/tools/court/payment-order">지급명령</Link>을 검토할 수 있습니다. 상대가 적법하게 이의하면 그 범위에서 소송으로 넘어갑니다.</li>
        <li>집주인이 수리비를 공제했다면 입주·퇴거 사진, 계약 특약, 수리 내역과 견적을 항목별로 대조해 다투는 금액을 구분합니다.</li>
      </ul>
      <h2>관련 법령과 판결</h2>
      <ul className="text-teal-800 underline">
        <li><a href="https://www.law.go.kr/법령/주택임대차보호법/제6조">주택임대차보호법 제6조 갱신</a> · <a href="https://www.law.go.kr/법령/주택임대차보호법/제6조의2">제6조의2 해지 통지</a> · <a href="https://www.law.go.kr/법령/주택임대차보호법/제3조의3">제3조의3 임차권등기명령</a></li>
        <li><a href="https://www.law.go.kr/법령/민법/제379조">민법 제379조 법정이율</a> · <a href="https://www.law.go.kr/법령/민법/제397조">제397조 금전채무</a> · <a href="https://www.law.go.kr/법령/민법/제479조">제479조 변제충당</a></li>
        <li><a href="https://www.law.go.kr/법령/민법/제536조">민법 제536조 동시이행</a> · <a href="https://www.law.go.kr/LSW/precInfoP.do?precSeq=622971">대법원 2026다201978 보증금반환 판결 전문</a></li>
      </ul>
    </GuideShell>
  );
}
