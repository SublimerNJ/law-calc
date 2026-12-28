'use client';

import { useState, type FormEvent } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { CATEGORIES, TOOLS } from '@/lib/tools-data';
import { compareLostIncome, injuryExample as example, type DiscountMethod } from '@/lib/calc/lost-income';

const tool = TOOLS.find((item) => item.id === 'lost-income')!;
const category = CATEGORIES.find((item) => item.id === 'damages')!;
const methodLabels = { hoffman: '호프만식(월 단리)', leibniz: '라이프니츠식(월 복리)' };
const exampleResult = compareLostIncome(example);
const empty = {
  age: '', monthlyIncome: '', retirement: '65', customRetirement: '',
  treatmentMonths: '', disabilityRate: '', faultRate: '',
};
const fieldClass = 'w-full bg-white border border-slate-300 rounded-lg px-3 py-3 text-base text-slate-900 focus:border-teal-700';
const labelClass = 'block text-sm font-medium text-slate-800 mb-1.5';

function won(value: number) {
  return value.toLocaleString('ko-KR') + '원';
}

export default function LostIncomePage() {
  const [fields, setFields] = useState(empty);
  const [method, setMethod] = useState<DiscountMethod>('hoffman');
  const [error, setError] = useState('');
  const [comparison, setComparison] = useState<typeof exampleResult | null>(null);
  const result = comparison?.[method];

  function update(field: keyof typeof empty, value: string) {
    setFields({ ...fields, [field]: value });
    setError('');
    setComparison(null);
  }

  function loadExample() {
    setFields({
      age: String(example.age), monthlyIncome: example.monthlyIncome.toLocaleString('ko-KR'),
      retirement: String(example.retirementAge), customRetirement: '',
      treatmentMonths: String(example.treatmentMonths), disabilityRate: String(example.disabilityRate),
      faultRate: String(example.faultRate),
    });
    setError('');
    setMethod('hoffman');
    setComparison(null);
  }

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const age = Number(fields.age);
    const monthlyIncome = Number(fields.monthlyIncome.replaceAll(',', ''));
    const retirementAge = Number(fields.retirement === 'custom' ? fields.customRetirement : fields.retirement);
    const treatmentMonths = Number(fields.treatmentMonths);
    const disabilityRate = Number(fields.disabilityRate);
    const faultRate = Number(fields.faultRate);

    if (!Number.isInteger(age) || age < 1 || age > 100) {
      return setError('사고 당시 나이를 1~100세 사이의 정수로 입력해 주세요.');
    }
    if (!Number.isSafeInteger(monthlyIncome * 240) || monthlyIncome <= 0) {
      return setError('월소득은 원 단위의 양수로 입력해 주세요. 금액의 자릿수도 확인해 주세요.');
    }
    if (!Number.isInteger(retirementAge) || retirementAge <= age || retirementAge > 120) {
      return setError('가동 종료 나이는 사고 당시보다 크고 120세 이하인 정수로 입력해 주세요.');
    }
    const remaining = (retirementAge - age) * 12;
    if (!Number.isInteger(treatmentMonths) || treatmentMonths < 0 || treatmentMonths > remaining) {
      return setError(`전혀 일하지 못한 기간은 0~${remaining}개월 사이의 정수로 입력해 주세요.`);
    }
    if (!fields.disabilityRate.trim() || !Number.isFinite(disabilityRate) || disabilityRate < 0 || disabilityRate > 100) {
      return setError('전혀 일하지 못한 기간 이후의 노동능력상실률을 0~100%로 입력해 주세요.');
    }
    if (!Number.isFinite(faultRate) || faultRate < 0 || faultRate > 100) {
      return setError('피해자 과실비율을 0~100%로 입력해 주세요.');
    }

    setError('');
    setComparison(compareLostIncome({ age, monthlyIncome, retirementAge, treatmentMonths, disabilityRate, faultRate }));
  }

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setFields({
        ...empty, age: '40', monthlyIncome: '3,000,000', retirement: '65',
        treatmentMonths: i === 0 ? '6' : '0', disabilityRate: i === 0 ? '0' : '20', faultRate: '10',
      });
      setMethod('hoffman');
      setError('');
      setComparison(null);
    }}>
      <form onSubmit={calculate} className="space-y-5">
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="font-semibold text-slate-900">부상 사례로 비교해 보기</h2>
            <button type="button" onClick={loadExample} className="rounded-lg border border-teal-700 bg-white px-3 py-2 text-sm font-medium text-teal-800 hover:bg-teal-50">
              혼합 사례 입력
            </button>
          </div>
          <p className="text-sm leading-relaxed text-slate-700 mt-2">
            40세에 사고를 당한 월소득 300만 원의 근로자가 6개월간 일을 쉬고, 이후 65세까지 노동능력의 20%를 잃었다고 가정합니다.
            피해자 과실 10%를 반영하면 두 방식의 차이는 <strong>{won(exampleResult.difference)}</strong>입니다.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="lost-income-age">사고 당시 만 나이 (세)</label>
            <input id="lost-income-age" required type="text" inputMode="numeric" pattern="[0-9]+" value={fields.age}
              onChange={event => update('age', event.target.value)} placeholder="40" className={fieldClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="lost-income-retirement">가동 종료 나이 (세)</label>
            <select id="lost-income-retirement" value={fields.retirement} onChange={event => update('retirement', event.target.value)} className={fieldClass}>
              <option value="65">65세 (일반 육체노동)</option>
              <option value="60">60세</option>
              <option value="custom">직접 입력</option>
            </select>
            {fields.retirement === 'custom' && (
              <input id="lost-income-custom-retirement" aria-label="가동 종료 나이 직접 입력" required type="text" inputMode="numeric" pattern="[0-9]+"
                value={fields.customRetirement} onChange={event => update('customRetirement', event.target.value)}
                placeholder="종료 나이" className={fieldClass + ' mt-2'} />
            )}
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="lost-income-monthly">사고 전 월소득 (원)</label>
          <input id="lost-income-monthly" required type="text" inputMode="numeric" value={fields.monthlyIncome}
            pattern="[0-9]+|[0-9]{1,3}(,[0-9]{3})+" placeholder="3,000,000" className={fieldClass}
            onChange={event => {
              const value = event.target.value;
              const digits = value.replaceAll(',', '');
              update('monthlyIncome', /^[0-9]{1,15}$/.test(digits) ? Number(digits).toLocaleString('ko-KR') : value);
            }} />
          <p className="text-xs text-slate-600 mt-1.5">근로자는 급여명세서에서 소득세를 떼기 전의 소득을 확인하세요. 부상 사례이므로 생계비를 일괄 공제하지 않습니다.</p>
        </div>
        <div>
          <label className={labelClass} htmlFor="lost-income-treatment">사고 직후 전혀 일하지 못한 기간 (개월)</label>
          <input id="lost-income-treatment" type="text" inputMode="numeric" pattern="[0-9]*" value={fields.treatmentMonths}
            onChange={event => update('treatmentMonths', event.target.value)} placeholder="비우면 0개월" className={fieldClass} />
          <p className="text-xs text-slate-600 mt-1.5">이 기간은 상실률 100%로 계산합니다. 일하면서 통원한 달까지 포함하면 금액이 커집니다.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="lost-income-disability">이후 노동능력상실률 (%)</label>
            <input id="lost-income-disability" required type="text" inputMode="decimal" pattern="[0-9]+([.][0-9]+)?" value={fields.disabilityRate}
              onChange={event => update('disabilityRate', event.target.value)} placeholder="20" className={fieldClass} />
            <p className="text-xs text-slate-600 mt-1.5">가동 종료까지 같은 비율을 적용합니다. 완전히 회복했다면 0을 입력하세요.</p>
          </div>
          <div>
            <label className={labelClass} htmlFor="lost-income-fault">피해자 과실비율 (%)</label>
            <input id="lost-income-fault" type="text" inputMode="decimal" pattern="[0-9]+([.][0-9]+)?" value={fields.faultRate}
              onChange={event => update('faultRate', event.target.value)} placeholder="비우면 0%" className={fieldClass} />
          </div>
        </div>
        {error && <p role="alert" className="text-red-700 text-sm">{error}</p>}
        <button data-calculate type="submit" className="w-full py-3 rounded-lg font-semibold text-white bg-teal-800 hover:bg-teal-900">
          두 방식으로 계산하기
        </button>
      </form>

      <div aria-live="polite">
        {comparison && result && (
          <section className="mt-6">
            <h2 className="text-lg font-semibold text-slate-900">계산 결과 · 과실 반영 후 일실수입</h2>
            <p className="text-sm mt-1 mb-3 text-slate-600">금액을 선택하면 아래에서 계산 과정을 볼 수 있습니다.</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {([comparison.hoffman, comparison.leibniz]).map(item => (
                <button key={item.method} type="button" aria-pressed={method === item.method}
                  onClick={() => setMethod(item.method)}
                  className="rounded-xl border border-slate-300 p-3 text-left text-sm text-slate-700 aria-pressed:border-teal-700 aria-pressed:bg-teal-50 aria-pressed:text-teal-900">
                  {methodLabels[item.method]}
                  <strong className="block mt-1 text-xl break-all tabular-nums">{won(item.lostIncomeAfterFault)}</strong>
                </button>
              ))}
            </div>
            <p className="text-sm text-slate-700 leading-relaxed mt-3">
              차이는 <strong>{won(comparison.difference)}</strong>입니다. 앞으로 매달 잃을 소득을 사고일에 한 번에 받는다고 보고 연 5%를 월 단위로 나눠 이자를 뺍니다.
              라이프니츠식은 이자에 붙는 이자까지 반영합니다.
              {comparison.hoffman.totalCoefficient === 240 && ' 이번 계산에는 호프만 계수 상한 240을 적용했습니다.'}
            </p>
            {result.lostIncomeAfterFault === 0 && (
              <p className="text-sm mt-2 text-teal-800">{result.faultRate === 100 ? '피해자 과실이 100%라서 상계 후 금액이 0원입니다.' : '금액이 0원입니다. 일하지 못한 기간과 상실률, 과실비율을 확인하세요.'}</p>
            )}
            <h3 className="font-semibold text-slate-900 mt-6 mb-2">{methodLabels[method]} · 가동기간 {result.remainingMonths}개월</h3>
            <dl className="rounded-xl border border-slate-200 divide-y divide-slate-200 text-sm text-slate-700">
              <div className="p-4">
                <dt>전혀 일하지 못한 {result.treatmentMonths}개월</dt>
                <dd>{won(result.monthlyIncome)} × {result.treatmentCoefficient.toFixed(6)} ≈ <strong>{won(result.treatmentLossBeforeFault)}</strong></dd>
              </div>
              <div className="p-4">
                <dt>이후 {result.residualDisabilityMonths}개월</dt>
                <dd>{won(result.monthlyIncome)} × {result.disabilityRate}% × {result.residualDisabilityCoefficient.toFixed(6)} ≈ <strong>{won(result.disabilityLossBeforeFault)}</strong></dd>
              </div>
              <div className="p-4">
                <dt>두 기간 합계에서 피해자 과실 {result.faultRate}% 차감</dt>
                <dd>{won(result.lostIncomeBeforeFault)} − {won(result.lostIncomeBeforeFault - result.lostIncomeAfterFault)} = <strong>{won(result.lostIncomeAfterFault)}</strong></dd>
              </div>
            </dl>
            <p className="mt-3 text-xs text-slate-600 leading-relaxed">
              전체 계수 {result.totalCoefficient.toFixed(6)}에서 첫 기간의 계수를 빼면 이후 기간의 계수가 됩니다. 계수에 개월 수가 포함돼 있습니다.
              계수는 화면에서만 반올림하고 각 기간의 손해와 과실 반영 후 금액은 원 미만을 버립니다.
            </p>
            <details className="text-sm mt-3 leading-relaxed text-slate-700">
              <summary className="font-medium cursor-pointer">월별 현재가 계수 계산식</summary>
              <p>사고 한 달 뒤를 첫 달로 보고 k번째 달의 값을 모두 더합니다. 월 할인율 r은 0.05 ÷ 12입니다.</p>
              <p>호프만식은 1 ÷ (1 + r × k)를 더하고 240까지 반영합니다. 라이프니츠식은 1 ÷ (1 + r)ᵏ를 더합니다.</p>
            </details>
          </section>
        )}
      </div>
      {result && <ActionInsight calculatorId="lost-income" amount={result.lostIncomeAfterFault} />}
    </CalculatorLayout>
  );
}
