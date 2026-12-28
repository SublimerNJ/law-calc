import Link from 'next/link';
import { TOOLS } from '@/lib/tools-data';
import { casebook } from '@/lib/cases/casebook';
import { guides } from '@/lib/guides';

export const metadata = {
  title: 'law-calc.kr 소개와 운영자 연락처',
  description:
    '개인 운영 법률계산기에서 제공하는 자료와 계산 범위, 제작 방법, 오류 수정 이력과 연락처를 공개합니다.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <article className="wrap section-pad info-page">
      <p className="kicker with-rule">서비스 소개</p>
      <h1 className="display-title">숫자의 근거를 직접 확인할 수 있도록</h1>
      <p className="case-lead">
        소송을 시작할 때 필요한 돈과 이긴 뒤 돌려받을 돈은 다릅니다. 월급명세서에 찍힌 돈과 퇴직금 계산에 쓰이는
        임금도 다를 수 있습니다. law-calc.kr은 이런 차이가 어디에서 생기는지 보여주는 무료 법률 도구입니다.
      </p>
      <div className="prose">
        <h2>누가 운영하나요?</h2>
        <p>
          개인이 운영하는 정보 서비스입니다. 운영자가 자료 선택과 수정, 프로그램 관리를 맡으며, 글을 정리하고
          계산 코드를 작성·점검할 때 생성형 AI를 사용합니다. 변호사·세무사·노무사 등 전문가가 전체 자료를 감수한
          서비스는 아닙니다. 사건을 수임하거나 이메일로 개별 상담을 제공하지 않습니다.
        </p>
        <h2>어디서 시작하면 되나요?</h2>
        <ul>
          <li>
            금액이 궁금하다면 <Link href="/tools">{TOOLS.length}개 법률 도구</Link>에서 자료와 입력 기준을
            찾으세요. 법에 정액표가 없는 위자료 등은 판단에 필요한 자료를 정리합니다.
          </li>
          <li>
            여러 방법 중 고민이라면 <Link href="/compare">비용 비교표</Link>에서 같은 금액을 넣고 계산 항목을
            비교하세요.
          </li>
          <li>
            법원의 판단 이유는 <Link href="/cases">판례 해설 {casebook.length}건</Link>에서, 절차와 기한은{' '}
            <Link href="/guides">실무 가이드 {guides.length}편</Link>에서 확인할 수 있습니다.
          </li>
        </ul>
        <h2>잘못된 계산을 발견하면</h2>
        <p>
          부상 일실수입 계산에서 생계비를 일괄 차감하던 오류처럼 결과가 달라지는 변경에는 수정 이유와 적용
          범위를 남깁니다. 이전 결과를 사용 중이라면 <Link href="/changelog">정정·변경 이력</Link>을 먼저 확인해
          주세요.
        </p>
        <p>
          <Link href="/editorial-policy">자료를 고르고 수치를 검증하는 방법</Link>과{' '}
          <Link href="/privacy">입력 정보와 쿠키 처리 방식</Link>을 공개합니다.
        </p>
        <h2>운영자 연락처</h2>
        <p>
          <a href="mailto:sublimernj@gmail.com">sublimernj@gmail.com</a> ·{' '}
          <Link href="/contact">계산 오류 제보 방법</Link>
        </p>
      </div>
    </article>
  );
}
