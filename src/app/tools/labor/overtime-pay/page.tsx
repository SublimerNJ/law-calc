'use client';

import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';
import { calculateOvertimePay } from '@/lib/calc/overtime-pay';

const tool = TOOLS.find(t => t.id === 'overtime-pay')!;
const category = CATEGORIES.find(c => c.id === 'labor')!;
const empty = { monthlyWage: '', baseHours: '209', overtime: '', night: '', holidays: [''] };
const field = 'mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-base text-zinc-900 focus:outline-teal-700';
const hoursInput = { type: 'number', inputMode: 'decimal', min: 0, step: 'any', placeholder: '0', className: field } as const;
const format = (value: number) => value.toLocaleString('ko-KR');

export default function OvertimePayPage() {
  const [form, setForm] = useState(empty);
  const [result, setResult] = useState<ReturnType<typeof calculateOvertimePay> | null>(null);

  function update(values: Partial<typeof empty>) {
    setResult(null);
    setForm({ ...form, ...values });
  }

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      update(i === 0
        ? { ...empty, monthlyWage: '2,508,000', overtime: '2', night: '1' }
        : { ...empty, monthlyWage: '2,508,000', night: '2', holidays: ['10'] });
    }}>
      <form className="space-y-5 text-sm text-zinc-800" onSubmit={event => {
        event.preventDefault();
        setResult(calculateOvertimePay({
          monthlyWage: Number(form.monthlyWage.replaceAll(',', '')),
          baseHours: Number(form.baseHours),
          overtime: Number(form.overtime),
          night: Number(form.night),
          holidays: form.holidays.map(Number),
        }));
      }}>
        <div>
          <h2 className="text-lg font-bold">한 달 근무기록으로 수당 계산하기</h2>
          <p className="mt-2 leading-relaxed text-zinc-600">
            상시 5인 이상 사업장에서 일반 근로시간제를 적용받는 월급제 근로자 기준입니다.
            휴게시간을 빼고 1시간 30분은 1.5로 적어 주세요.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label>월 통상임금 (원)
            <input required inputMode="numeric" pattern="[0-9]+|[0-9]{1,3}(,[0-9]{3})+" title="원 단위 정수를 입력하세요."
              value={form.monthlyWage} onChange={event => update({ monthlyWage: event.target.value })}
              placeholder="2,508,000" className={field} />
          </label>
          <label>월 통상임금 산정 기준시간
            <input {...hoursInput} required value={form.baseHours} onChange={event => update({ baseHours: event.target.value })} />
          </label>
        </div>
        <p className="text-xs text-zinc-600">주 40시간에 유급 주휴 8시간이면 보통 월 209시간입니다. 근로계약의 유급시간 조건이 다르면 기준시간을 바꾸세요.</p>

        <label className="block">휴일을 제외한 연장근로 합계 (시간)
          <input {...hoursInput} value={form.overtime} onChange={event => update({ overtime: event.target.value })} />
        </label>
        <fieldset>
          <legend className="font-semibold">휴일근로 (하루씩 입력)</legend>
          <p className="my-2 text-xs text-zinc-600">하루 8시간 초과분은 자동으로 구분합니다. 위 연장근로 칸에는 휴일 근무를 더하지 마세요.</p>
          {form.holidays.map((value, index) => (
            <div key={index} className="mb-2 flex items-end gap-3">
              <label className="flex-1">휴일 {index + 1} 근무시간
                <input {...hoursInput} max={24} value={value} onChange={event => {
                  const holidays = [...form.holidays];
                  holidays[index] = event.target.value;
                  update({ holidays });
                }} />
              </label>
              {form.holidays.length > 1 && (
                <button type="button" className="px-2 py-3 text-zinc-600 underline" aria-label={`휴일 ${index + 1} 삭제`}
                  onClick={() => update({ holidays: form.holidays.filter((_, i) => i !== index) })}>삭제</button>
              )}
            </div>
          ))}
          {form.holidays.length < 31 && (
            <button type="button" className="py-2 font-medium text-teal-800" onClick={() => update({ holidays: [...form.holidays, ''] })}>
              + 휴일 하루 추가
            </button>
          )}
        </fieldset>

        <label className="block">야간근로 합계 (22시부터 다음 날 6시까지)
          <input {...hoursInput} value={form.night} onChange={event => update({ night: event.target.value })} />
          <span className="mt-2 block text-xs leading-relaxed text-zinc-600">연장·휴일 근무와 겹친 야간 시간도 포함하세요. 야간에는 시급의 50%만 추가합니다.</span>
        </label>
        <div className="flex flex-wrap justify-between gap-3">
          <button type="button" className="py-1 text-teal-800 underline" onClick={() => update({
            monthlyWage: '2,508,000', baseHours: '209', overtime: '', night: '2', holidays: ['10'],
          })}>휴일 10시간 중 야간 2시간 예시 넣기</button>
          <button type="button" className="py-1 text-zinc-600 underline" onClick={() => update(empty)}>초기화</button>
        </div>
        <button type="submit" data-calculate className="w-full rounded-lg bg-teal-800 py-3 text-base font-semibold text-white hover:bg-teal-900">수당 계산하기</button>
      </form>
      {result?.error && <p role="alert" className="mt-4 text-sm text-red-700">{result.error}</p>}
      {result?.total !== undefined && (
        <section className="mt-6 border-t border-stone-200 pt-5">
          <div role="status">
            <h2 className="text-base font-semibold">기본 월급 외 수당 합계</h2>
            <p className="mt-1 text-2xl font-bold text-teal-800">{format(result.total)}원</p>
            <p className="mt-2 text-sm text-zinc-700">통상시급은 월 {format(Number(form.monthlyWage.replaceAll(',', '')))}원 ÷ {form.baseHours}시간으로 약 {format(result.hourlyWage)}원입니다.</p>
          </div>
          <dl className="my-4 divide-y divide-stone-200 text-sm">
            {result.lines.map(line => (
              <div key={line.label} className="flex flex-wrap justify-between gap-2 py-3">
                <dt>{line.label} · {format(line.hours)}시간 × 통상시급 × {line.rate}배</dt>
                <dd className="font-semibold">{format(line.amount)}원</dd>
              </div>
            ))}
          </dl>
          <p className="text-xs leading-relaxed text-zinc-600">
            중간 시급을 반올림하지 않고 합계를 구합니다. 각 항목을 원 단위로 반올림해 표시하므로 합계와 차이가 날 수 있습니다.
            월급에 포함된 유급휴일분은 제외했고 이미 지급된 시간외수당은 차감하지 않았습니다.
          </p>
          <ActionInsight calculatorId="overtime-pay" amount={result.total} />
        </section>
      )}
    </CalculatorLayout>
  );
}
