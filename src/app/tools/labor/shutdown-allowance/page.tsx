'use client';

import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';
import { shutdownDaily } from '@/lib/calc/labor-benefits';
import { roundWon } from '@/lib/calc/round-won';

const tool = TOOLS.find(t => t.id === 'shutdown-allowance')!;
const category = CATEGORIES.find(c => c.id === 'labor')!;
const field = 'mt-2 w-full rounded-lg border border-stone-300 px-3 py-2.5 text-base focus:outline-teal-700';
const money = { inputMode: 'numeric', pattern: '[0-9]+|[0-9]{1,3}(,[0-9]{3})+', className: field } as const;

export default function ShutdownAllowancePage() {
  const [approved, setApproved] = useState(false);
  const [form, setForm] = useState({ average: '', days: '', ordinary: '', rate: '' });
  const [result, setResult] = useState<{ basis: string; daily: number; total: number; days: number } | null>(null);
  const [error, setError] = useState('');

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setForm({ average: i === 0 ? '120,000' : '160,000', ordinary: '100,000', days: i === 0 ? '5' : '3', rate: '' });
      setApproved(false);
      setResult(null);
      setError('');
    }}>
      <form className="space-y-5 text-sm text-zinc-800" onChange={() => { setResult(null); setError(''); }}
        onSubmit={event => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const average = Number(String(data.get('average')).replaceAll(',', ''));
          const ordinary = Number(String(data.get('ordinary') ?? '').replaceAll(',', ''));
          const days = Number(data.get('days'));
          const rate = approved ? Number(data.get('rate')) : undefined;
          const daily = shutdownDaily(average, ordinary, rate);
          const total = roundWon(daily * days);
          if (!Number.isSafeInteger(average) || average <= 0 || !Number.isSafeInteger(ordinary) ||
              (data.get('ordinary') && !ordinary) || !Number.isSafeInteger(days) || !Number.isSafeInteger(total)) {
            setError('임금은 하루 기준의 양수로, 휴업일수는 정수로 입력해 주세요.');
            return;
          }
          const basis = approved ? `승인 지급률 ${rate}%`
            : ordinary > 0 && ordinary < average * 70 / 100 ? '통상임금 기준 선택' : '평균임금 70%';
          setResult({ basis, daily, days, total });
        }}>
        <h2 className="text-lg font-semibold">하루 단위로 쉬었을 때의 휴업수당</h2>
        <p>상시 5인 이상 사업장에서 사용자 귀책사유로 일하지 못하고 해당 일의 임금을 받지 않은 경우에 사용하세요.</p>
        <label className="block">1일 평균임금 (원)
          <input {...money} name="average" value={form.average} onChange={e => setForm({ ...form, average: e.target.value })} required placeholder="120,000" />
        </label>
        <label className="block">휴업일수 (일)
          <input type="number" required min="1" name="days" value={form.days} onChange={e => setForm({ ...form, days: e.target.value })} inputMode="numeric" placeholder="5" className={field} />
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={approved} onChange={event => setApproved(event.target.checked)} />
          노동위원회가 기준 미달 지급률을 승인한 경우
        </label>
        {approved ? (
          <label className="block">승인서에 적힌 평균임금 대비 지급률 (%)
            <input type="number" name="rate" value={form.rate} onChange={e => setForm({ ...form, rate: e.target.value })} required min="0" max="69.9999" step="any" inputMode="decimal" placeholder="60" className={field} />
          </label>
        ) : (
          <label className="block">1일 통상임금 (원, 선택)
            <input {...money} name="ordinary" value={form.ordinary} onChange={e => setForm({ ...form, ordinary: e.target.value })} placeholder="100,000" />
            <span className="mt-2 block text-xs text-zinc-600">통상시급에 1일 소정근로시간을 곱한 금액입니다. 비워 두면 평균임금의 70%만 계산합니다.</span>
          </label>
        )}
        {error && <p role="alert" className="text-red-700">{error}</p>}
        <button type="submit" data-calculate className="w-full rounded-lg bg-teal-800 py-3 font-semibold text-white hover:bg-teal-900">휴업수당 계산하기</button>
      </form>
      {result && (
        <section className="mt-6 border-t border-stone-200 pt-5">
          <div role="status">
            <h2 className="font-semibold">휴업수당 참고액 · {result.basis}</h2>
            <p className="my-2 text-2xl font-bold text-teal-800">{result.total.toLocaleString('ko-KR')}원</p>
            <p className="text-sm">하루 {result.daily.toLocaleString('ko-KR')}원 × {result.days}일 (합계는 원 단위 반올림)</p>
          </div>
          <ActionInsight calculatorId="shutdown-allowance" amount={result.total} />
        </section>
      )}
    </CalculatorLayout>
  );
}
