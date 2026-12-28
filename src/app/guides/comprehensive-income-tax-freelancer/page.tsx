import type { Metadata } from 'next';
import GuideShell from '@/components/guides/GuideShell';

const title = '프리랜서 3.3% 원천징수, 환급과 추가 납부 계산법';
const description = '외주 대금 1,000만 원을 예로 들어 세전 수입과 입금액을 구분하고, 원천징수한 소득세와 지방소득세를 따로 정산합니다.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://law-calc.kr/guides/comprehensive-income-tax-freelancer' },
};

export default function FreelancerTaxGuide() {
  return (
    <GuideShell
      title={title}
      category="세금"
      datePublished="2026-04-08"
      dateModified="2026-12-28"
      description={description}
      path="/guides/comprehensive-income-tax-freelancer"
      toolHref="/tools/tax/comprehensive-income-tax"
      toolLabel="종합소득세 계산기 열기"
    >
      <p>
        2026년 한 해 동안 출판사 두 곳에서 삽화 작업을 맡아 각각 600만 원과 400만 원을 받기로 했습니다.
        두 곳 모두 인적용역 사업소득으로 3.3%를 떼고 송금해 통장에는 580만 2,000원과 386만 8,000원이 들어왔습니다.
        이 경우 <strong>세금 신고에 쓸 총수입금액은 1,000만 원</strong>입니다. 입금액 967만 원과 차이 나는 33만 원은
        출판사가 미리 뗀 소득세 30만 원과 개인지방소득세 3만 원입니다.
      </p>
      <p>
        여기서는 국내 거주자가 원천징수 대상인 인적용역 사업소득만 받았다고 가정합니다.
        소득세율 3%를 먼저 적용하고 그 세금의 10%를 개인지방소득세로 함께 징수합니다.
        외주라는 이름만 보고 같은 비율을 적용하지 마세요. 지급명세서에서 근로소득, 사업소득, 일시적인 강연료 등
        기타소득 중 어디에 해당하는지부터 확인합니다.
        {' '}<a href="https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1033235019">소득세법 제129조</a> ·{' '}
        <a href="https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1031176375">지방세법 제103조의13</a>
      </p>

      <h2>경비가 300만 원이면 4만 4,000원 환급</h2>
      <p>
        장부에 기록한 경비 중 300만 원이 인정됐다고 가정합니다. 본인 기본공제만 받고 일반 사업자의 표준세액공제를
        적용합니다. 성실사업자 특례, 다른 공제나 감면, 중간예납, 가산세는 없는 사례입니다.
      </p>
      <ol>
        <li>수입 1,000만 원에서 경비 300만 원을 빼면 사업소득금액은 700만 원입니다.</li>
        <li>본인 기본공제 150만 원을 빼면 세율을 적용할 과세표준은 550만 원입니다.</li>
        <li>소득세는 550만 원의 6%인 33만 원에서 표준세액공제 7만 원을 빼면 26만 원입니다. 이미 낸 30만 원 중 4만 원을 돌려받습니다.</li>
        <li>개인지방소득세는 550만 원의 0.6%인 3만 3,000원에서 7,000원을 공제하면 2만 6,000원입니다. 이미 낸 3만 원 중 4,000원을 돌려받습니다.</li>
      </ol>

      <h2>경비가 100만 원이면 8만 8,000원 추가 납부</h2>
      <p>
        다른 조건은 같고 필요경비가 100만 원뿐이라면 사업소득금액은 900만 원, 과세표준은 750만 원입니다.
        소득세는 45만 원에서 7만 원을 공제한 38만 원입니다. 개인지방소득세는 4만 5,000원에서 7,000원을 공제한
        3만 8,000원입니다. 각각 이미 낸 세금을 빼면 <strong>소득세 8만 원과 개인지방소득세 8,000원</strong>이 남습니다.
      </p>
      <p>
        두 계산 모두 2026년 귀속분의 첫 세율 구간을 적용했습니다. 회사 급여도 있다면 일반적으로 연말정산한
        근로소득금액과 사업소득금액을 합산하고, 급여에서 이미 정산한 세금도 반영해야 합니다.
        그때는 위 사례의 세율과 표준세액공제액이 달라질 수 있습니다.
      </p>
      <ul>
        <li>
          소득세 계산 근거는{' '}
          <a href="https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1032880697">기본공제</a>,{' '}
          <a href="https://www.law.go.kr/법령/소득세법/제55조">종합소득세율</a>,{' '}
          <a href="https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1032880909">표준세액공제</a>입니다.
        </li>
        <li>
          개인지방소득세는{' '}
          <a href="https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1031176989">지방세법 제92조</a>와{' '}
          <a href="https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1021964939">지방세특례제한법 제167조의2</a>를 적용했습니다.
        </li>
      </ul>

      <h2>실제 경비는 어떤 자료로 확인할까</h2>
      <p>
        삽화가가 작업용 소프트웨어 구독료를 냈다면 결제 영수증에 이용 기간과 작업한 프로젝트를 함께 적어 두세요.
        개인 용도와 업무 용도가 섞여 있다면 업무에 쓴 부분을 구분할 근거가 필요합니다.
        선결제한 금액이나 여러 해 쓰는 고가 장비를 모두 결제한 해의 경비로 잡아도 되는지는 별도로 확인하세요.
      </p>
      <p>
        장부가 없을 때 소득을 추정하는 방법도 업종과 수입 규모 등에 따라 달라집니다. 단순경비율 대상자는
        수입에 업종별 비율을 곱해 경비를 구합니다. 기준경비율 대상자는 매입비용, 사업용 자산 임차료, 인건비 등
        주요경비를 증빙으로 확인하고 나머지 경비에 기준경비율을 적용합니다. 이 경우 배율을 적용한 비교 금액도 확인합니다.
        장부 작성 의무가 있는데 장부 없이 신고하면 가산세가 생길 수 있습니다.
        {' '}<a href="https://www.law.go.kr/lsLawLinkInfo.do?chrClsCd=010202&lsJoLnkSeq=1001061615">소득세법 시행령 제143조 제4항</a>
      </p>

      <h2>계산기와 신고서에서 대조할 숫자</h2>
      <ol>
        <li>출판사별 지급명세서와 계약서를 맞춰 봅니다. 통장에 입금된 금액을 지급명세서 금액에 다시 더하면 수입이 중복됩니다.</li>
        <li>아래 계산기에서 근로소득 선택을 해제하고 사업소득만 고릅니다. 첫 사례의 종합소득금액은 경비를 뺀 700만 원입니다. 인적공제는 본인 1명, 다른 공제 입력액은 0원으로 둡니다.</li>
        <li>계산기에 표시된 세금에는 미리 낸 33만 원이 반영되지 않습니다. 소득세는 30만 원과, 개인지방소득세는 3만 원과 각각 비교합니다.</li>
      </ol>
      <p>
        일반적인 종합소득세 확정신고·납부 기간은 다음 해 5월 1일부터 31일까지입니다. 성실신고확인서 제출자는
        6월 30일까지입니다. 홈택스 신고 후에는 연계된 위택스 등에서 개인지방소득세도 신고됐는지 확인하세요.
        중간예납이 있었다면 국세는 돌려받으면서 지방세는 더 낼 수도 있습니다.
        {' '}<a href="https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7664&mi=2224">국세청 신고 기한과 경비 계산</a> ·{' '}
        <a href="https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=239072&mi=41095">국세청 환급 안내</a>
      </p>
    </GuideShell>
  );
}
