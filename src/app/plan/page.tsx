import Link from 'next/link';
import PlanLinks from '@/components/cases/PlanLinks';
import { plans } from '@/lib/plans';
import { TOOLS } from '@/lib/tools-data';
export const metadata = {
  title: '상황별 계산과 법률 대응 일정표',
  description:
    '교통사고 합의안부터 퇴직 정산, 보증금 반환, 소송 실익과 가족 재산까지 상황별로 비교하고 계산 근거를 PDF로 남기세요.',
  alternates: { canonical: '/plan' },
};
export default function PlanIndex() {
  return (
    <div className="wrap section-pad">
      <div className="kicker with-rule">상황별 계산</div>
      <h1 className="display-title">무슨 일이 있으세요?</h1>
      <p className="mb-7 text-stone-700 leading-7">
        사건을 고르면 함께 따져 봐야 할 금액과 서류를 한 장에 정리해 드립니다. 먼저 예시 숫자를 내 조건에 맞게 바꿔
        보세요.
      </p>
      <PlanLinks />
      <Link href="/plan/timeline" className="mt-6 block rounded-xl bg-[#064c42] px-6 py-5 text-white">
        <strong className="text-lg">법률 대응 일정표 →</strong>
        <p className="mt-2 text-sm text-teal-50">
          지급명령 이의신청, 민사 항소, 상속과 재산분할에 필요한 서류와 달력상 기한을 확인하세요.
        </p>
      </Link>
      <section className="home-block">
        <h2 className="text-2xl font-bold mb-5">계산에 필요한 값을 모를 때</h2>
        {plans.map((p) => (
          <div className="py-4 border-t border-stone-300 flex flex-wrap gap-3 items-center" key={p.id}>
            <Link className="w-full sm:w-60 font-bold" href={'/plan/' + p.id}>
              {p.name}
            </Link>
            {p.tools.slice(0, 3).map((id) => {
              const t = TOOLS.find((t) => t.id === id)!;
              return (
                <Link key={id} href={t.route} className="text-sm text-teal-900 underline underline-offset-4">
                  {t.name}
                </Link>
              );
            })}
          </div>
        ))}
      </section>
    </div>
  );
}
