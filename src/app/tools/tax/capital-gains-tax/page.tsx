'use client';

import { Suspense, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';
import { readAmount } from '@/lib/cases/compare';
import { calculateCapitalGains, singleHomeExample, type CapitalGainsInput } from '@/lib/calc/capital-gains';

const tool = TOOLS.find(t => t.id === 'capital-gains-tax')!;
const category = CATEGORIES.find(c => c.id === 'tax')!;
const won = (amount: number) => amount.toLocaleString('ko-KR') + '원';
const guide = '/guides/capital-gains-tax-exemption';
const field = 'w-full min-w-0 bg-white border border-slate-300 rounded-lg px-3 py-3 text-base text-slate-900 focus:border-teal-700';
const label = 'block text-sm font-medium text-slate-800 mb-1.5';
const blank = {
  acquisitionPrice: '', transferPrice: '', expenses: '', acquisitionDate: '', transferDate: '',
  assetType: 'house' as CapitalGainsInput['assetType'], houseCount: '1' as CapitalGainsInput['houseCount'],
  exemptionConfirmed: false, residenceYears: '',
};
const example = {
  ...singleHomeExample,
  acquisitionPrice: singleHomeExample.acquisitionPrice.toLocaleString('ko-KR'),
  transferPrice: singleHomeExample.transferPrice.toLocaleString('ko-KR'),
  expenses: singleHomeExample.expenses.toLocaleString('ko-KR'),
  residenceYears: String(singleHomeExample.residenceYears),
};
const exampleResult = calculateCapitalGains(singleHomeExample);

export default function CapitalGainsTaxPage() {
  return (
    <Suspense fallback={<CapitalGainsForm showExample={false} />}>
      <LinkedForm />
    </Suspense>
  );
}

function LinkedForm() {
  const showExample = useSearchParams().get('example') === 'single-home';
  return <CapitalGainsForm key={String(showExample)} showExample={showExample} />;
}

function CapitalGainsForm({ showExample }: { showExample: boolean }) {
  const [fields, setFields] = useState(showExample ? example : blank);
  const [result, setResult] = useState(showExample ? exampleResult : null);
  const [error, setError] = useState('');

  function change(patch: Partial<typeof blank>) {
    setFields({ ...fields, ...patch });
    setResult(null);
    setError('');
  }

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(null);
    setError('');
    try {
      setResult(calculateCapitalGains({
        ...fields,
        acquisitionPrice: readAmount(fields.acquisitionPrice, 1, Number.MAX_SAFE_INTEGER) ?? NaN,
        transferPrice: readAmount(fields.transferPrice, 1, Number.MAX_SAFE_INTEGER) ?? NaN,
        expenses: readAmount(fields.expenses.trim() || '0', 0, Number.MAX_SAFE_INTEGER) ?? NaN,
        residenceYears: readAmount(fields.residenceYears, 0, 9999) ?? NaN,
      }));
    } catch (cause) {
      if (!(cause instanceof RangeError)) throw cause;
      setError(cause.message);
    }
  }

  return (
    <CalculatorLayout
      tool={tool}
      category={category}
      onExample={(i) => {
        change(i === 0 ? {
          ...blank, assetType: 'commercial', acquisitionPrice: '100,000,000', transferPrice: '102,000,000',
          expenses: '0', acquisitionDate: '2024-01-01', transferDate: '2026-07-01',
        } : { ...example, acquisitionPrice: '1,000,000,000', expenses: '0' });
      }}
    >
      <form onSubmit={calculate} className="premium-card space-y-5 p-5 mb-5">
        <div className="rounded-xl border border-stone-200 bg-stone-50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-semibold text-stone-900">15억 원에 판 1주택 사례</h2>
            <button type="button" onClick={() => change(example)}
              className="rounded-lg border border-teal-700 bg-white px-3 py-2.5 text-sm font-medium text-teal-800 hover:bg-teal-50">
              가이드 사례 입력
            </button>
          </div>
          <p className="mt-2 text-sm leading-6 text-stone-700">
            9억 8,000만 원에 사서 5년 보유하고 3년 거주했습니다. 추가 필요경비 2,000만 원과
            비과세 요건 충족을 가정합니다. <Link className="underline text-teal-800" href={guide}>계산 과정 보기</Link>
          </p>
        </div>
        <fieldset>
          <legend className={label}>자산 유형</legend>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {([['house', '주택'], ['land', '토지'], ['commercial', '상가'], ['stock', '주식(차익만)']] as const).map(([assetType, name]) => (
              <label key={assetType} className="flex items-center gap-2 py-2 cursor-pointer text-sm">
                <input type="radio" name="assetType" checked={fields.assetType === assetType} className="accent-teal-800"
                  onChange={() => change({ assetType, exemptionConfirmed: false, residenceYears: '' })} />
                {name}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          {([['acquisitionPrice', '취득가액', '300,000,000'], ['transferPrice', '양도가액', '500,000,000'],
            ['expenses', '추가 필요경비', '0']] as const).map(([key, name, placeholder]) => (
            <div key={key} className={key === 'expenses' ? 'sm:col-span-2' : ''}>
              <label className={label} htmlFor={key}>{name} (원)</label>
              <input id={key} type="text" inputMode="numeric" className={field} required={key !== 'expenses'}
                placeholder={placeholder} value={fields[key]}
                onChange={event => change({ [key]: event.target.value })}
                onBlur={() => {
                  const value = readAmount(fields[key], 0, Number.MAX_SAFE_INTEGER);
                  if (value !== null) setFields({ ...fields, [key]: value.toLocaleString('ko-KR') });
                }} />
              {key === 'expenses' && <p className="mt-1.5 text-xs leading-5 text-slate-600">
                취득가액에 포함되지 않은 비용 중 세법상 인정되는 금액만 입력하세요. 비워 두면 0원입니다.
              </p>}
            </div>
          ))}
          {([['acquisitionDate', '취득일'], ['transferDate', '양도일']] as const).map(([key, name]) => (
            <div key={key} className="min-w-0">
              <label className={label} htmlFor={key}>{name}</label>
              <input id={key} type="date" className={field} required value={fields[key]}
                onChange={event => change({ [key]: event.target.value, exemptionConfirmed: false })} />
            </div>
          ))}
        </div>

        {fields.assetType === 'house' && (
          <>
            <fieldset>
              <legend className={label}>세대 보유 주택 수</legend>
              <div className="flex gap-x-5 gap-y-2 flex-wrap">
                {([['1', '1주택'], ['2', '2주택'], ['3+', '3주택 이상']] as const).map(([houseCount, name]) => (
                  <label key={houseCount} className="flex items-center gap-2 py-2 cursor-pointer text-sm">
                    <input type="radio" name="houseCount" checked={fields.houseCount === houseCount} className="accent-teal-800"
                      onChange={() => change({ houseCount, exemptionConfirmed: false, residenceYears: '' })} />
                    {name}
                  </label>
                ))}
              </div>
            </fieldset>
            {fields.houseCount === '1' ? (
              <div>
                <label className="flex items-start gap-2 text-sm font-medium text-slate-900 cursor-pointer">
                  <input type="checkbox" checked={fields.exemptionConfirmed} className="accent-teal-800 mt-0.5 size-4 shrink-0"
                    onChange={event => change({ exemptionConfirmed: event.target.checked })} />
                  1세대 1주택 비과세 요건을 별도로 확인했습니다
                </label>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  취득 당시 조정대상지역 여부와 보유·거주 요건을 <Link href={guide} className="underline text-teal-800">가이드에서 확인</Link>하세요.
                  선택하지 않으면 전체 차익에 일반 과세를 적용합니다. 날짜를 바꾸면 다시 확인해야 합니다.
                </p>
                {fields.exemptionConfirmed && (
                  <div className="mt-3">
                    <label className={label} htmlFor="residenceYears">실거주 기간 (만 연수)</label>
                    <input id="residenceYears" type="text" inputMode="numeric" className={field} required
                      placeholder="거주하지 않았다면 0" value={fields.residenceYears}
                      onChange={event => change({ residenceYears: event.target.value })} />
                    <p className="mt-1.5 text-xs leading-5 text-slate-600">보유 3년 이상·거주 2년 이상이면 보유와 거주 각 연 4%씩, 합계 최대 80%를 공제합니다.</p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm leading-6 text-amber-900">
                {fields.houseCount === '2' ? '2주택 20%p' : '3주택 이상 30%p'} 중과와 장기보유특별공제 배제, 일시적 2주택 특례는 적용하지 않습니다.
                조정대상지역 여부와 예외를 별도로 확인하세요.
              </p>
            )}
          </>
        )}
        {fields.assetType !== 'stock' && (
          <p className="text-sm leading-6 text-slate-600">
            2026년 기준으로 등기된 부동산 한 건에 연간 기본공제 250만 원을 모두 쓸 수 있다고 가정합니다.
            과거 연도별 규정, 비사업용 토지 중과, 감면과 다른 거래의 손익은 반영하지 않습니다.
          </p>
        )}
        {error && <p role="alert" className="text-red-800 text-sm">{error}</p>}
        <div className="flex gap-3">
          <button type="submit" data-calculate className="grow py-3 rounded-lg font-semibold bg-teal-800 text-white hover:bg-teal-900">
            계산하기
          </button>
          <button type="button" onClick={() => change(blank)} className="rounded-lg border border-stone-300 px-4 text-sm">
            입력 초기화
          </button>
        </div>
      </form>

      {result && (
        <section aria-label="계산 결과" aria-live="polite" className="premium-card p-5 mb-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-3">{fields === example ? '15억 원 예시 계산 결과' : '계산 결과'}</h2>
          {[fields.acquisitionPrice, fields.transferPrice, fields.expenses].some(v => Number(v.replaceAll(',', '')) > 10_000_000_000)
            && <p className="mb-3 text-sm text-amber-900">100억 원을 초과한 금액이 있습니다. 입력 단위를 확인하세요.</p>}
          {result.totalTax === undefined ? (
            <p>경비 차감 후 주식 양도차익은 <strong>{won(result.gain)}</strong>입니다. 상장 여부와 국내외 구분, 대주주 요건 등에 따라 다른 주식 세액은 계산하지 않습니다.</p>
          ) : (
            <>
              {result.gain <= 0 ? <p>이 거래에서 과세할 차익이 없습니다.</p> : result.exempt && (
                <p className="mb-4 rounded-lg bg-teal-50 p-3 text-sm text-teal-900">
                  {result.taxableGain === 0 ? '1세대 1주택 비과세를 적용했습니다.'
                    : '전체 차익과 장기보유특별공제에 (양도가액 − 12억 원) ÷ 양도가액을 각각 적용했습니다.'}
                </p>
              )}
              <dl className="space-y-3 text-sm">
                {[
                  ['추가 필요경비', won(Number(fields.expenses.replaceAll(',', '')))],
                  ['전체 양도차익', won(result.gain)],
                  ['과세 대상 양도차익', won(result.taxableGain)],
                  ['보유 기간', result.holdingYears + '년'],
                  [`장기보유특별공제 (${result.longTermRate}%)`, won(result.longTermDeduction)],
                  ['양도소득금액', won(result.income)],
                  ['적용한 기본공제', won(result.basicDeduction)],
                  ['과세표준', won(result.taxBase)],
                  ['적용 세율', result.taxRate],
                  ['양도소득세', won(result.computedTax)],
                  ['개인지방소득세', won(result.localTax)],
                ].map(([name, value]) => (
                  <div key={name} className="flex flex-wrap justify-between gap-x-3 gap-y-1">
                    <dt className="text-slate-600">{name}</dt>
                    <dd className="font-semibold tabular-nums">{value}</dd>
                  </div>
                ))}
                <div className="flex flex-wrap justify-between items-center gap-2 pt-3 border-t border-stone-200">
                  <dt>예상 세액 합계</dt>
                  <dd className="text-xl font-bold text-teal-900 tabular-nums">{won(result.totalTax)}</dd>
                </div>
              </dl>
              {result.gain > 0 && (
                <p className="mt-4 text-sm leading-6">전체 차익 대비 세금은 {(result.totalTax / result.gain * 100).toFixed(2)}%이며,
                  세후 차익은 {won(result.gain - result.totalTax)}입니다.</p>
              )}
            </>
          )}
        </section>
      )}
      {result?.totalTax !== undefined && <ActionInsight calculatorId="capital-gains-tax" amount={result.totalTax} />}
    </CalculatorLayout>
  );
}
