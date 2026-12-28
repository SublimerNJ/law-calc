'use client';

import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { calculateSeverance } from '@/lib/calc/severance';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';

const tool = TOOLS.find(t => t.id === 'severance-pay')!;
const category = CATEGORIES.find(c => c.id === 'labor')!;
const empty = { startDate: '', endDate: '', mode: 'monthly' as 'monthly' | 'total', monthly: '', total: '', ordinary: '' };
const field = 'mt-1.5 block w-full min-w-0 rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-base text-zinc-900 focus:outline-teal-700';
const money = { inputMode: 'numeric', pattern: '[0-9]+|[0-9]{1,3}(,[0-9]{3})+', title: '원 단위 정수를 입력해 주세요.', className: field } as const;
const format = (n: number) => n.toLocaleString('ko-KR', { maximumFractionDigits: 2 });

export default function SeverancePayPage() {
  const [form, setForm] = useState(empty);
  const [result, setResult] = useState<ReturnType<typeof calculateSeverance> | null>(null);
  const monthly = form.mode === 'monthly';

  function update(values: Partial<typeof empty>) {
    setResult(null);
    setForm({ ...form, ...values });
  }

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      update(i === 0
        ? { ...empty, startDate: '2025-04-01', endDate: '2026-04-01', mode: 'total', total: '10,800,000' }
        : { ...empty, startDate: '2024-10-01', endDate: '2026-10-01', mode: 'total', total: '11,040,000' });
    }}>
      <form className="space-y-5 text-sm text-zinc-800" onSubmit={event => {
        event.preventDefault();
        setResult(calculateSeverance({
          startDate: form.startDate,
          endDate: form.endDate,
          wageMode: form.mode,
          wage: Number(form[form.mode].replaceAll(',', '')),
          dailyOrdinaryWage: form.ordinary ? Number(form.ordinary.replaceAll(',', '')) : undefined,
        }));
      }}>
        <div>
          <h2 className="text-lg font-bold">퇴직 전 3개월의 임금으로 계산하기</h2>
          <p className="mt-2 leading-relaxed text-zinc-600">
            4주 평균 주 소정근로시간이 15시간 이상이고 계속근로기간에 공백이나 중간정산이 없는 일반 퇴직금 기준입니다.
            육아휴직처럼 평균임금에서 제외할 기간이 있다면 <a className="underline" href="https://www.moel.go.kr/retirementpayCal.do">고용노동부 계산기</a>에서 해당 기간도 입력하세요.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="min-w-0">입사일
            <input required type="date" value={form.startDate} onChange={e => update({ startDate: e.target.value })} className={field} />
          </label>
          <label className="min-w-0">퇴직일 (마지막 재직일 다음 날)
            <input required type="date" value={form.endDate} onChange={e => update({ endDate: e.target.value })} className={field} />
          </label>
        </div>
        <fieldset>
          <legend className="mb-2 font-semibold">임금 입력 방식</legend>
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2">
              <input type="radio" name="wageMode" checked={monthly} onChange={() => update({ mode: 'monthly' })} className="accent-teal-800" />
              월급으로 입력
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="wageMode" checked={!monthly} onChange={() => update({ mode: 'total' })} className="accent-teal-800" />
              3개월 합계로 입력
            </label>
          </div>
        </fieldset>
        <label className="block">
          {monthly ? '월 급여 (세전, 원)' : '퇴직 전 3개월 총임금 (세전, 원)'}
          <input {...money} required value={form[form.mode]} onChange={e => update({ [form.mode]: e.target.value })}
            placeholder={monthly ? '3,000,000' : '9,000,000'} />
          <span className="mt-2 block text-xs leading-relaxed text-zinc-600">
            {monthly ? '월급의 3배를 사용합니다. 수당이 바뀌거나 상여금을 반영할 때는 3개월 합계를 선택하세요.'
              : '해당 기간의 급여와 수당에 평균임금에 넣을 상여금·연차수당 몫까지 합산하세요.'}
          </span>
        </label>
        <label className="block">1일 통상임금 (선택, 원)
          <input {...money} value={form.ordinary} onChange={e => update({ ordinary: e.target.value })} placeholder="112,000" />
          <span className="mt-2 block text-xs leading-relaxed text-zinc-600">
            시간급 통상임금에 하루 소정근로시간을 곱한 금액입니다. 비우면 통상임금 하한을 비교하지 않고 평균임금만 사용합니다.
          </span>
        </label>
        <div className="flex flex-wrap justify-between gap-3">
          <button type="button" className="py-1 text-teal-800 underline" onClick={() => update({
            ...empty, startDate: '2024-04-01', endDate: '2026-04-01', mode: 'total', total: '9,000,000', ordinary: '112,000',
          })}>가이드 예시 넣기</button>
          <button type="button" className="py-1 text-zinc-600 underline" onClick={() => update(empty)}>초기화</button>
        </div>
        <button type="submit" data-calculate className="w-full rounded-lg bg-teal-800 py-3 text-base font-semibold text-white hover:bg-teal-900">퇴직금 계산하기</button>
      </form>
      {result?.error && <p role="alert" className="mt-4 text-sm text-red-700">{result.error}</p>}
      {result?.eligible === false && (
        <p role="status" className="mt-5 text-sm leading-relaxed text-amber-900">
          입력한 재직기간은 {format(result.totalDays)}일로 달력상 1년 미만입니다. 법정 퇴직금의 근속 요건을 채우지 못했습니다.
          계약을 갱신했다면 최초 입사일을, 별도 지급 약정이 있다면 회사 규정을 확인하세요.
        </p>
      )}
      {result?.eligible && (
        <section className="mt-6 border-t border-stone-200 pt-5 text-sm">
          <div role="status">
            <h2 className="text-base font-semibold">예상 퇴직금 (세전)</h2>
            <p className="mt-1 text-2xl font-bold text-teal-800">{format(result.severancePay)}원</p>
            <p className="mt-2 leading-relaxed text-zinc-700">
              {result.dailyOrdinaryWage === undefined
                ? '1일 통상임금을 입력하지 않아 평균임금으로만 계산했습니다. 통상임금이 더 높으면 퇴직금이 늘어납니다.'
                : result.appliedWage > result.dailyAverageWage
                  ? <>더 높은 1일 통상임금을 적용했습니다. 평균임금만으로 계산하면 {format(result.averageOnlyPay)}원이며, 두 계산의 차이는 <strong>{format(result.severancePay - result.averageOnlyPay)}원</strong>입니다.</>
                  : '1일 평균임금이 통상임금 이상이어서 평균임금을 적용했습니다.'}
            </p>
          </div>
          {result.threeMonthTotal > 300_000_000 && <p className="mt-2 text-amber-900">3개월 총임금이 3억 원을 넘습니다. 금액 단위를 확인하세요.</p>}
          <dl className="my-4 divide-y divide-stone-200">
            <div className="flex flex-wrap justify-between gap-2 py-3">
              <dt>재직일수</dt><dd>{format(result.totalDays)}일</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 py-3">
              <dt>평균임금 산정 기간</dt><dd>{result.periodStart} ~ {result.periodEnd} ({result.threeMonthDays}일)</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 py-3">
              <dt>1일 평균임금</dt><dd>{format(result.threeMonthTotal)}원 ÷ {result.threeMonthDays}일 = {format(result.dailyAverageWage)}원</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 py-3">
              <dt>1일 통상임금</dt><dd>{result.dailyOrdinaryWage === undefined ? '미입력' : format(result.dailyOrdinaryWage) + '원'}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 py-3 font-semibold">
              <dt>세전 퇴직금 산식</dt><dd>{format(result.appliedWage)}원 × 30일 × {format(result.totalDays)}일 ÷ 365일</dd>
            </div>
          </dl>
          <p className="text-xs leading-relaxed text-zinc-600">
            하루 임금은 소수 둘째 자리까지 표시하되 계산에는 원래 값을 쓰고 최종 금액의 원 미만만 버립니다.
            퇴직소득세와 실수령액은 계산하지 않습니다. <a className="underline" href="https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7880">국세청 퇴직소득세 계산 방법</a>
          </p>
          <ActionInsight calculatorId="severance-pay" amount={result.severancePay} />
        </section>
      )}
    </CalculatorLayout>
  );
}
