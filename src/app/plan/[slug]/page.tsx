import Link from 'next/link';
import { notFound } from 'next/navigation';
import { plans } from '@/lib/plans';
import { casebook } from '@/lib/cases/casebook';
import { TOOLS } from '@/lib/tools-data';
import Checklist from '@/components/cases/Checklist';
import { PlanSheet, Timeline } from './Sheet';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return [...plans.map((p) => ({ slug: p.id })), { slug: 'timeline' }];
}
const calendar = {
  name: '법률 대응 일정표',
  question: '송달일이나 사건을 안 날부터 언제까지 무엇을 준비해야 할까요?',
};
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = slug === 'timeline' ? calendar : plans.find((p) => p.id === slug);
  if (!page) notFound();
  return { title: page.name, description: page.question, alternates: { canonical: '/plan/' + slug } };
}
export default async function PlanPage({ params }: Props) {
  const { slug } = await params;
  const plan = plans.find((p) => p.id === slug);
  if (!plan && slug !== 'timeline') notFound();
  const page = plan ?? calendar;
  const ids = plan?.tools ?? ['payment-order', 'statute-of-limitations', 'inheritance-order', 'property-division'];
  const notes = ids.flatMap((id) => casebook.filter((n) => n.toolId === id).slice(0, 2)).slice(0, 4);
  return (
    <div className="wrap section-pad planner">
      <nav className="crumb text-sm mb-6">
        <Link href="/plan">← 상황별 계산</Link>
      </nav>
      <div className="kicker with-rule">{plan?.topic ?? '기한 확인'}</div>
      <h1 className="display-title">{page.name}</h1>
      <p className="mb-6 leading-7 text-stone-700 print:hidden">{page.question}</p>
      {plan ? <PlanSheet plan={plan} /> : <Timeline />}
      <div className="plan-extras print:hidden">
        <div>
          {plan && <Checklist title={plan.topic + ' 준비 자료'} items={plan.checklist} />}
          {plan && (
            <Link className="rail-compare" href="/plan/timeline">
              대응 일정표 열기 →
            </Link>
          )}
        </div>
        <div>
          <h2 className="font-bold mb-3">항목별 상세 계산</h2>
          <nav className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-teal-900 underline underline-offset-4">
            {ids.map((id) => {
              const t = TOOLS.find((t) => t.id === id)!;
              return (
                <Link key={id} href={t.route}>
                  {t.name}
                </Link>
              );
            })}
          </nav>
          {notes.length > 0 && (
            <aside className="case-links mt-7">
              <h2>판결과 증빙 자료</h2>
              {notes.map((n) => (
                <Link key={n.slug} href={'/cases/' + n.slug}>
                  <span>
                    {n.court} {n.docket}
                  </span>
                  {n.title} ↗
                </Link>
              ))}
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
