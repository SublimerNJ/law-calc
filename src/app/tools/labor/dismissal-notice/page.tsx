'use client';

import { useState } from 'react';
import Link from 'next/link';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';
import { dismissalNotice } from '@/lib/calc/labor-benefits';

const tool = TOOLS.find(t => t.id === 'dismissal-notice')!;
const category = CATEGORIES.find(c => c.id === 'labor')!;
const field = 'mt-2 w-full rounded-lg border border-stone-300 px-3 py-2.5 text-base focus:outline-teal-700';

export default function DismissalNoticePage() {
  const [form, setForm] = useState({ wage: '', monthly: '209', daily: '8', notice: '' });
  const [result, setResult] = useState<ReturnType<typeof dismissalNotice> | null>(null);
  const [error, setError] = useState('');

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setForm({ wage: i === 0 ? '2,508,000' : '3,135,000', monthly: '209', daily: '8', notice: i === 0 ? '6' : '29' });
      setResult(null);
      setError('');
    }}>
      <form className="space-y-5 text-sm text-zinc-800" onChange={() => { setResult(null); setError(''); }}
        onSubmit={event => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const wage = Number(String(data.get('wage')).replaceAll(',', ''));
          const next = dismissalNotice(wage, Number(data.get('monthly')), Number(data.get('daily')), Number(data.get('notice')));
          if (!Number.isSafeInteger(wage) || wage <= 0 || !Number.isSafeInteger(next.allowance)) {
            setError('통상임금과 기준시간을 확인해 주세요.');
            return;
          }
          setResult(next);
        }}>
        <h2 className="text-lg font-semibold">해고 통보를 받은 날과 해고일 확인</h2>
        <p>사용자가 근로관계를 일방적으로 종료하고 제26조 예외에 해당하지 않는 경우의 계산입니다. 계속 일한 기간이 3개월 미만이면 예고 의무가 적용되지 않습니다.</p>
        <label className="block">월 통상임금 (원)
          <input name="wage" value={form.wage} onChange={e => setForm({ ...form, wage: e.target.value })} inputMode="numeric" required pattern="[0-9]+|[0-9]{1,3}(,[0-9]{3})+" placeholder="2,508,000" className={field} />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label>월 통상임금 산정 기준시간
            <input name="monthly" value={form.monthly} onChange={e => setForm({ ...form, monthly: e.target.value })} type="number" inputMode="decimal" step="any" required min="0.01" max="744" className={field} />
          </label>
          <label>1일 소정근로시간
            <input name="daily" value={form.daily} onChange={e => setForm({ ...form, daily: e.target.value })} type="number" inputMode="decimal" step="any" required min="0.01" max="24" className={field} />
          </label>
        </div>
        <p className="text-xs text-zinc-600">주 40시간, 유급 주휴 8시간을 가정한 값입니다. 근로계약에 맞춰 바꿔 주세요.</p>
        <label className="block">해고예고일수 (즉시 해고는 0일)
          <input name="notice" value={form.notice} onChange={e => setForm({ ...form, notice: e.target.value })} type="number" inputMode="numeric" required min="0" placeholder="6" className={field} />
        </label>
        {error && <p role="alert" className="text-red-700">{error}</p>}
        <button type="submit" data-calculate className="w-full rounded-lg bg-teal-800 py-3 font-semibold text-white hover:bg-teal-900">해고예고수당 계산하기</button>
      </form>
      {result && (
        <section className="mt-6 border-t border-stone-200 pt-5">
          <div role="status">
            <h2 className="font-semibold">예고수당 기준액</h2>
            <p className="my-2 text-2xl font-bold text-teal-800">{result.allowance.toLocaleString('ko-KR')}원</p>
            <p className="text-sm">{result.payableDays
              ? `1일 통상임금 약 ${result.dailyWage.toLocaleString('ko-KR')}원에 30일을 곱했습니다. 최종 금액은 원 단위로 반올림했습니다.`
              : '입력한 예고 기간이 30일 이상이므로 예고 기간 부족에 따른 수당은 계산하지 않습니다.'}</p>
          </div>
          {result.payableDays > 0 && <ActionInsight calculatorId="dismissal-notice" amount={result.allowance} />}
        </section>
      )}
      <Link href="/tools/labor/unfair-dismissal" className="mt-6 inline-block text-sm text-teal-800 underline">부당해고 기간의 임금상당액도 따로 계산하기</Link>
    </CalculatorLayout>
  );
}
