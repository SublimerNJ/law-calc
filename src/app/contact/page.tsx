import Link from 'next/link';

export const metadata = {
  title: '문의 및 오류 제보',
  description: '계산 오류나 법령 개정 사항을 운영자에게 알리는 방법과 안전하게 예시를 작성하는 요령입니다.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  const template =
    '페이지 주소\n\n관련 기준일\n\n개인정보를 뺀 예시 입력\n\n표시된 결과 / 예상한 결과\n\n확인할 원문 주소';
  return (
    <article className="wrap section-pad info-page">
      <p className="kicker with-rule">운영자에게 연락하기</p>
      <h1 className="display-title">계산 결과가 다르게 나왔나요?</h1>
      <p className="case-lead">
        계산 과정의 오류, 법령 개정, 열리지 않는 링크를 알려 주세요. 입력칸의 실제 이름이나 사건번호 대신 비슷한
        가상의 숫자로 알려주셔도 됩니다.
      </p>
      <div className="prose">
        <h2>이렇게 적어 주시면 재현할 수 있습니다</h2>
        <p>
          예를 들어 “퇴직금 계산기에서 4월 1일 퇴직으로 입력했습니다. 계산기는 직전 세 달을 90일로 표시하는데
          회사 계산서에는 91일로 적혀 있어요”라는 제보에는 퇴직 연도까지 적어 주세요. 윤년에는 2월이 하루 더
          길기 때문입니다.
        </p>
        <p>
          급여명세서 원본, 계좌번호, 연락처, 상대방의 신상정보나 진료기록을 보내지 마세요. 사건 수임과 개별
          자문은 받지 않습니다.
        </p>
        <h2>문의 주소</h2>
        <p>
          <a href="mailto:sublimernj@gmail.com">sublimernj@gmail.com</a>
        </p>
      </div>
      <a
        className="solid-link"
        href={
          'mailto:sublimernj@gmail.com?subject=' +
          encodeURIComponent('[law-calc.kr] 오류 제보') +
          '&body=' +
          encodeURIComponent(template)
        }
      >
        제보 양식으로 메일 앱 열기 ↗
      </a>
      <div className="prose">
        <p>작성 화면만 열립니다. 내용을 검토한 뒤 직접 보내세요.</p>
        <p>
          <Link href="/changelog">최근 수정 사항</Link> · <Link href="/editorial-policy">검증 절차</Link> ·{' '}
          <Link href="/privacy">개인정보 처리 안내</Link>
        </p>
      </div>
    </article>
  );
}
