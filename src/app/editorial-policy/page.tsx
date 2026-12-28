import Link from 'next/link';

export const metadata = {
  title: '계산식과 판례를 확인하는 방법',
  description: '법령 적용일, 법원의 판단과 가상 예시 구분, 계산식의 경계값 검증과 정정 방법을 공개합니다.',
  alternates: { canonical: '/editorial-policy' },
};
export default function Policy() {
  return (
    <article className="wrap section-pad info-page">
      <p className="kicker with-rule">편집 정책</p>
      <h1 className="display-title">결과가 나온 과정을 확인하는 방법</h1>
      <p className="case-lead">
        기준일이 달라지면 같은 사건도 계산 결과가 달라질 수 있습니다. 원문에서 적용할 조항을 찾고 계산기에 넣은
        조건을 대조하는 방법을 소개합니다.
      </p>
      <div className="prose">
        <h2>법령은 사건 날짜와 맞춰 읽습니다</h2>
        <p>
          <a href="https://www.law.go.kr/">국가법령정보센터</a>의 본문·부칙과 별표,{' '}
          <a href="https://www.scourt.go.kr/">법원</a>의 예규·공지, <a href="https://www.nts.go.kr/">국세청</a>
          과 <a href="https://www.moel.go.kr/">고용노동부</a>의 적용 안내를 우선합니다. 계산기에서 근거 확인일은
          자료를 대조한 날입니다. 과거 사건에는 당시 시행되던 조문과 경과 규정이 적용될 수 있습니다.
        </p>
        <h2>재판에서 인정된 사실과 예시 금액을 나눕니다</h2>
        <p>
          <Link href="/cases/lost-income-night-pay">버스 기사 야간수당 사건</Link>에서는 법원이 계속 받을 수
          있는 수당을 어떻게 판단했는지 정리했습니다. 같은 화면에서 바꿔 볼 수 있는 월급과 휴업기간은 원리를
          설명하려고 설정한 가상의 사례입니다. 재판의 주문, 파기환송 범위, 법원이 판단에 쓴 사실관계는 출처의
          원문에서 확인할 수 있습니다.
        </p>
        <h2>경계에서 결과가 달라지는지 확인합니다</h2>
        <p>
          예를 들어 두 사람이 다투는 금전청구를 <Link href="/compare#court">법원 접수 비용 비교표</Link>에 넣어
          보세요. 청구액이 3,000만 원에서 3,000만 1원으로 늘면 1심 송달료 예납 기준이 1인당 10회에서 15회로
          바뀝니다. 1회분 5,640원으로 계산한 차액은 56,400원입니다. 인지액의 100원 미만을 버리는 규칙 때문에 이
          두 값의 인지액은 같습니다.
        </p>
        <p>
          이처럼 구간이 바뀌는 지점의 양쪽 값과 별도로 계산한 예시를 대조합니다. 일부 계산은 일수나 세부
          항목별로 원 미만을 처리해 최종 금액에서 한 번 반올림한 값과 다를 수 있습니다. 해당 도구의 계산 과정과
          적용 범위를 먼저 확인하세요.
        </p>
        <h2>고쳐야 할 내용은 기록으로 남깁니다</h2>
        <p>
          운영자는 생성형 AI를 자료 정리와 개발에 활용합니다. 자동 테스트는 입력과 수식을 확인하는 절차이며 개별
          사건에 대한 법률 판단을 보증하지 않습니다. 오류가 확인되면 영향을 받는 계산식, 예시, 안내 문구를 함께
          점검하고 주요 변경을 <Link href="/changelog">변경 이력</Link>에 기록합니다.
        </p>
        <p>
          <Link href="/about">운영 주체</Link> · <Link href="/contact">정정 요청</Link> ·{' '}
          <Link href="/terms">이용약관</Link>
        </p>
      </div>
    </article>
  );
}
