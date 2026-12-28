import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';

const exampleHref = '/tools/tax/capital-gains-tax?example=single-home';
const title = '1세대 1주택 양도세, 15억 원에 팔면 얼마가 과세될까';
const description = '한 채를 15억 원에 판 사례로 12억 원 초과분의 양도차익과 장기보유특별공제를 계산하고, 2026년 달라진 일시적 2주택 처분 기한을 확인합니다.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://law-calc.kr/guides/capital-gains-tax-exemption' },
};

export default function CapitalGainsGuide() {
  return (
    <GuideShell
      title={title}
      category="세금"
      datePublished="2026-04-08"
      dateModified="2026-12-28"
      description={description}
      path="/guides/capital-gains-tax-exemption"
      toolHref={exampleHref}
      toolLabel="15억 원 예시로 양도세 계산기 열기"
    >
      <p>
        한 채를 15억 원에 팔아 5억 원의 차익이 났습니다. 1세대 1주택 비과세 요건을 갖췄다면
        이 중 <strong>과세 대상 양도차익은 1억 원</strong>입니다. 주택과 딸린 토지의 실제 양도가액에서
        12억 원을 넘는 3억 원이 차지하는 비율은 20%입니다. 전체 차익 5억 원에 이 비율을 곱합니다.
        여기서 장기보유특별공제 등도 뺄 수 있습니다.
        {' '}<a href="https://nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=8799&mi=12271">국세청 고가주택 계산 방법</a>
      </p>

      <h2>계산 전에 주택 수와 거주 요건부터 확인하세요</h2>
      <p>
        일반적인 주택 매매에서는 양도일 현재 국내에 보유한 주택을 세대 단위로 봅니다.
        본인 명의가 한 채여도 배우자 등 세대원의 주택을 함께 확인하세요.
        조합원입주권이나 분양권이 있다면 취득일과 관련 특례도 따로 살펴야 합니다.
        {' '}<a href="https://www.law.go.kr/법령/소득세법/제89조">소득세법 제89조</a>
      </p>
      <ul>
        <li>
          <strong>보유 기간.</strong> 원칙적으로 2년 이상 보유해야 합니다.
          양도일은 통상 잔금을 모두 받은 날입니다. 그 전에 소유권이전등기를 했다면 등기 접수일을 봅니다.
          계약일만 기준으로 2년을 계산하지 않도록 잔금 내역과 등기사항증명서를 대조하세요.
        </li>
        <li>
          <strong>거주 기간.</strong> 2017년 8월 3일 이후 취득했고 취득 당시 조정대상지역에 있었다면
          원칙적으로 보유 기간 중 2년 이상 거주해야 합니다. 이후 지역 지정이 풀렸어도 취득 당시 이력을 확인하세요.
        </li>
        <li>
          <strong>지정 전 계약.</strong> 지역 지정 공고일 전에 계약을 맺고 계약금까지 냈으며 그 지급일에 세대가
          무주택이었다면 거주 기간 제한을 받지 않는 예외가 있습니다. 계약서와 계약금 이체 내역을 함께 준비하세요.
          {' '}<a href="https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1033246071">소득세법 시행령 제154조</a>
        </li>
      </ul>

      <h2>5년 보유하고 3년 거주했다면</h2>
      <p>
        2021년 6월 30일에 취득한 단독 명의의 등기된 주택을 2026년 6월 30일에 팔았다고 가정합니다. 취득가액은 9억 8,000만 원이고
        별도로 인정되는 필요경비는 2,000만 원입니다. 위 비과세 요건을 충족했고 같은 해 다른 부동산 양도는 없습니다.
      </p>
      <ol>
        <li>15억 원에서 취득가액과 필요경비를 빼면 전체 양도차익은 5억 원입니다.</li>
        <li>5억 원 × (15억 원 − 12억 원) ÷ 15억 원으로 과세 대상 양도차익 1억 원을 구합니다.</li>
        <li>보유 5년의 공제율 20%와 거주 3년의 공제율 12%를 더합니다. 1억 원의 32%인 3,200만 원을 공제하면 양도소득금액은 6,800만 원입니다.</li>
        <li>연간 기본공제 250만 원을 전액 적용하면 세율을 매길 과세표준은 6,550만 원입니다.</li>
        <li>5,000만 원까지의 세액 624만 원에 초과분 1,550만 원의 24%인 372만 원을 더합니다. <strong>양도소득세 산출세액은 996만 원</strong>입니다. 개인지방소득세 99만 6,000원을 포함한 합계는 1,095만 6,000원입니다.</li>
      </ol>
      <p>
        <Link href={exampleHref}>계산기에서 15억 원 예시 불러오기</Link>를 누르면 거래금액과 날짜, 공제 조건이 채워집니다.
        실거주 기간만 2년으로 줄여 다시 계산하면 거주 공제율은 8%가 됩니다. 합계 공제율이 28%로 내려가
        과세표준은 400만 원 늘어 6,950만 원이 되고, 양도소득세는 1,092만 원으로 오릅니다. 보유 3년 이상, 거주 2년 이상 등 요건을 갖춘 1세대 1주택의 공제율은
        보유와 거주 각각 최대 40%입니다. 거주 요건 없이 비과세가 가능한 주택도 이 특별공제율을 적용할 때는
        거주 기간을 따로 확인해야 합니다.
        {' '}<a href="https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1032210833">시행령 제159조의4</a> ·{' '}
        <a href="https://www.nts.go.kr/tax/sub/1.1.3.세액계산흐름.html">국세청 공제율표와 계산 순서</a> ·{' '}
        <a href="https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7711&mi=2312">양도소득세율</a> ·{' '}
        <a href="https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1031177743">개인지방소득세율</a>
      </p>

      <h2>이사 때문에 잠시 두 채가 됐다면</h2>
      <p>
        일반적인 대체 취득의 경우 종전 주택을 산 뒤 1년 이상 지나 새집을 사야 합니다.
        종전 주택 자체도 보유·거주 요건을 충족해야 합니다. 새집 취득일부터 종전 주택을 팔 때까지의 기한은
        2026년 10월 1일 시행된 개정 규정과 부칙을 함께 봐야 합니다.
      </p>
      <ul>
        <li>
          <strong>2년.</strong> 2026년 8월 4일 이후 새집을 취득한 시점에 두 주택이 모두 조정대상지역에 있고
          2026년 10월 1일 이후 종전 주택을 판다면 원칙적으로 이 기한을 적용합니다.
        </li>
        <li>
          <strong>3년.</strong> 두 집 중 한 곳만 조정대상지역인 경우 등에는 3년입니다.
          두 곳 모두 해당하더라도 2026년 8월 3일까지 새집이나 취득 권리를 취득했거나,
          그날까지 매매계약을 체결하고 계약금도 냈다는 증빙이 있다면 종전 규정을 적용합니다.
          조정대상지역 공고 전 취득·계약에 대한 예외도 확인하세요.
        </li>
      </ul>
      <p>
        예를 들어 두 집 모두 조정대상지역이고 새집 잔금을 2026년 9월에 지급했다면,
        계약을 맺고 계약금까지 낸 날이 7월인지 8월 말인지에 따라 처분 기한이 1년 달라질 수 있습니다.
        {' '}<a href="https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1033241465">시행령 제155조 제1항</a> ·{' '}
        <a href="https://www.law.go.kr/lsRvsDocListP.do?lsId=003956">대통령령 제36737호 부칙 제2조</a>
      </p>

      <h2>신고 전 경비와 비과세 요건, 신고 기한 확인</h2>
      <p>
        계산기의 추가 필요경비에는 취득가액에 이미 포함한 비용을 중복해서 넣지 마세요.
        위 사례에서 경비 2,000만 원을 빠뜨리면 과세 대상 차익이 1억 400만 원으로 늘어납니다.
        실제 신고 때는 거래계약서와 비용별 영수증, 이체 내역을 대조하세요.
        {' '}<a href="https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1032881291">소득세법 제97조</a>
      </p>
      <p>
        예시에서는 비과세 요건이 충족됐다고 가정해 확인란을 선택했습니다.
        본인 거래를 입력할 때는 조정대상지역 지정 이력과 세대별 보유 현황을 먼저 확인하세요.
        계산기는 일시적 2주택 특례나 다주택 중과 대상 여부를 판정하지 않습니다.
      </p>
      <p>
        예시처럼 과세 대상인 일반 주택 매매의 예정신고·납부 기한은 양도일이 속한 달의 말일부터 2개월 이내입니다.
        같은 해 다른 부동산 양도도 있었다면 다음 해 5월 합산 확정신고가 필요한지도 확인하세요.
        {' '}<a href="https://nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7707&mi=2308">국세청 양도 시기와 신고 기한</a>
      </p>
    </GuideShell>
  );
}
