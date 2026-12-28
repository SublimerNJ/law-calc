'use client';

import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';

const tool = TOOLS.find(t => t.id === 'comprehensive-property-tax')!;
const category = CATEGORIES.find(c => c.id === 'tax')!;

type HouseCount = '1' | '2';

interface CompTaxResult {
  totalAssessedValue: number;
  deduction: number;
  taxBase: number;
  calculatedTax: number;
  seniorDeduction: number;
  finalTax: number;
  ruralSpecialTax: number;
  total: number;
  exempt: boolean;
}

function calculateComprehensivePropertyTax(
  assessedValue: number,
  houseCount: HouseCount,
  singleHousehold: boolean,
  age: number,
): CompTaxResult {
  const deduction = houseCount === '1' && singleHousehold ? 1_200_000_000 : 900_000_000;
  const fairMarketRatio = 0.6;
  const taxBase = Math.max(0, Math.floor((assessedValue - deduction) * fairMarketRatio));

  if (taxBase <= 0) {
    return {
      totalAssessedValue: assessedValue,
      deduction,
      taxBase: 0,
      calculatedTax: 0,
      seniorDeduction: 0,
      finalTax: 0,
      ruralSpecialTax: 0,
      total: 0,
      exempt: true,
    };
  }

  // Progressive tax rates (2-house or less, general)
  let tax: number;
  if (taxBase <= 300_000_000) {
    tax = taxBase * 0.005;
  } else if (taxBase <= 600_000_000) {
    tax = 1_500_000 + (taxBase - 300_000_000) * 0.007;
  } else if (taxBase <= 1_200_000_000) {
    tax = 3_600_000 + (taxBase - 600_000_000) * 0.01;
  } else if (taxBase <= 2_500_000_000) {
    tax = 9_600_000 + (taxBase - 1_200_000_000) * 0.013;
  } else if (taxBase <= 5_000_000_000) {
    tax = 26_500_000 + (taxBase - 2_500_000_000) * 0.015;
  } else if (taxBase <= 9_400_000_000) {
    tax = 64_000_000 + (taxBase - 5_000_000_000) * 0.02;
  } else {
    tax = 152_000_000 + (taxBase - 9_400_000_000) * 0.027;
  }

  tax = Math.floor(tax);

  // Senior deduction (single household only)
  let seniorDeductionRate = 0;
  if (singleHousehold) {
    if (age >= 70) seniorDeductionRate = 0.4;
    else if (age >= 65) seniorDeductionRate = 0.3;
    else if (age >= 60) seniorDeductionRate = 0.2;
  }

  const seniorDeduction = Math.floor(tax * seniorDeductionRate);
  const finalTax = Math.max(0, tax - seniorDeduction);
  const ruralSpecialTax = Math.floor(finalTax * 0.2);

  return {
    totalAssessedValue: assessedValue,
    deduction,
    taxBase,
    calculatedTax: tax,
    seniorDeduction,
    finalTax,
    ruralSpecialTax,
    total: finalTax + ruralSpecialTax,
    exempt: false,
  };
}

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

export default function ComprehensivePropertyTaxPage() {
  const [assessedValue, setAssessedValue] = useState('');
  const [houseCount, setHouseCount] = useState<HouseCount>('1');
  const [singleHousehold, setSingleHousehold] = useState(false);
  const [age, setAge] = useState('');
  const [result, setResult] = useState<CompTaxResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  const handleCalculate = () => {
    setError(null);
    setWarning(null);
    const val = parseInt(assessedValue.replace(/,/g, ''), 10);
    if (!val || val <= 0) {
      setError('주택 공시가격을 입력해주세요.');
      setResult(null);
      return;
    }
    if (val > 10_000_000_000) {
      setWarning('공시가격이 100억원을 초과합니다. 입력값을 확인해주세요.');
    }
    const ageVal = parseInt(age, 10) || 0;
    if (singleHousehold && ageVal > 120) {
      setWarning('연령이 120세를 초과합니다. 확인해주세요.');
    }
    setResult(calculateComprehensivePropertyTax(val, houseCount, singleHousehold, ageVal));
  };

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAssessedValue(e.target.value.replace(/[^0-9]/g, ''));
  };

  return (
    <CalculatorLayout
      tool={tool}
      category={category}
      onExample={(i) => {
        setAssessedValue('1200000000');
        setHouseCount('1');
        setSingleHousehold(i === 0);
        setAge('');
        setResult(null);
        setError(null);
        setWarning(null);
      }}
    >
      <div className="premium-card p-6 mb-4" onChange={() => { setResult(null); setError(null); setWarning(null); }}>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">계산 정보 입력</h2>

        <div className="mb-4">
          <label htmlFor="comprehensive-property-tax-value" className="block text-sm text-slate-600 mb-2">주택 공시가격 합산 (원) *</label>
          <input id="comprehensive-property-tax-value"
            type="text"
            inputMode="numeric"
            value={assessedValue ? parseInt(assessedValue).toLocaleString('ko-KR') : ''}
            onChange={handleValueChange}
            placeholder="예: 1,500,000,000"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
          {assessedValue && (
            <p className="text-xs text-gray-500 mt-1">
              {parseInt(assessedValue).toLocaleString('ko-KR')}원
            </p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-sm text-slate-600 mb-2">보유 주택 수</label>
          <div className="flex gap-2">
            {[
              { value: '1' as HouseCount, label: '1주택' },
              { value: '2' as HouseCount, label: '2주택' },
            ].map(opt => (
              <button
                key={opt.value}
                aria-pressed={houseCount === opt.value}
                onClick={() => { setHouseCount(opt.value); setSingleHousehold(false); setResult(null); setError(null); setWarning(null); }}
                className={`px-4 py-2 rounded-lg text-sm border transition-colors ${
                  houseCount === opt.value
                    ? 'border-[#10b981] bg-[#10b981]/10 text-slate-900'
                    : 'border-slate-200 text-slate-600 hover:border-gray-500'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              disabled={houseCount !== '1'}
              checked={singleHousehold}
              onChange={e => setSingleHousehold(e.target.checked)}
              className="accent-[#10b981]"
            />
            <span className="text-sm text-slate-600">1세대 1주택자</span>
          </label>
        </div>

        {singleHousehold && (
          <div className="mb-4">
            <label htmlFor="comprehensive-property-tax-age" className="block text-sm text-slate-600 mb-2">1세대 1주택자 연령 (만 나이, 고령자공제용)</label>
            <input id="comprehensive-property-tax-age"
              type="text"
              inputMode="numeric"
              value={age}
              onChange={e => setAge(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="예: 65"
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
            />
          </div>
        )}

        <div className="mb-6 p-3 rounded-lg bg-white border border-slate-200 glassmorphism glass-panel">
          <p className="text-xs text-gray-500">
            1세대 1주택자의 장기보유공제는 이 계산에서 제외했습니다. 공제율은 5년 이상 20%, 10년 이상 40%, 15년 이상 50%입니다.
          </p>
        </div>

        {error && <p role="alert" className="text-red-700 text-sm mb-3">{error}</p>}
        {warning && <p role="status" className="text-amber-800 text-sm mb-3">{warning}</p>}
        <button
          data-calculate
          onClick={handleCalculate}
          className="w-full py-3 rounded-lg font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: category.color }}
        >
          계산하기
        </button>
      </div>

      {result !== null && (
        <>
        <div className="premium-card p-6 mb-8">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">계산 결과</h2>

          {result.exempt ? (
            <div className="p-4 rounded-lg bg-[#10b981]/10 border border-[#10b981]/30 mb-4">
              <p className="text-[#10b981] font-semibold">비과세</p>
              <p className="text-sm text-slate-600 mt-1">
                공시가격 합산이 공제금액({formatNumber(result.deduction)}원) 이하라 과세표준이 0원입니다. 이 계산에서는 주택분 종합부동산세가 부과되지 않습니다.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">공시가격 합산</span>
                  <span className="text-slate-900">{formatNumber(result.totalAssessedValue)}원</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">공제금액</span>
                  <span className="text-slate-900">{formatNumber(result.deduction)}원</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">과세표준 (공제 후 금액의 60%)</span>
                  <span className="text-slate-900">{formatNumber(result.taxBase)}원</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">산출세액</span>
                  <span className="text-slate-900">{formatNumber(result.calculatedTax)}원</span>
                </div>
                {result.seniorDeduction > 0 && (
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">고령자공제</span>
                    <span className="text-red-600">-{formatNumber(result.seniorDeduction)}원</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">종합부동산세</span>
                  <span className="text-slate-900">{formatNumber(result.finalTax)}원</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">농어촌특별세 (20%)</span>
                  <span className="text-slate-900">{formatNumber(result.ruralSpecialTax)}원</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 mb-4">
                <div className="flex justify-between">
                  <span className="text-base font-semibold text-slate-900">예상 합계 (재산세 등 공제 전)</span>
                  <span className="text-xl font-bold" style={{ color: category.color }}>
                    {formatNumber(result.total)}원
                  </span>
                </div>
              </div>
            </>
          )}

          <div className="pt-4 border-t border-slate-200">
            <p className="text-xs font-semibold text-slate-600 mb-1">계산식</p>
            <pre className="text-xs font-mono text-slate-600 bg-white rounded p-2 mb-3 whitespace-pre-wrap glassmorphism glass-panel">
{`(공시가격 - 공제액) × 60% = 과세표준
과세표준 구간별 세액의 합계 = 산출세액
산출세액 - 고령자공제 = 종합부동산세
종합부동산세 × 20% = 농어촌특별세`}
            </pre>
            <p className="text-xs text-gray-500">
              법적 근거: 종합부동산세법 제8조(과세표준·공제), 제9조(세율 및 세액)
            </p>
          </div>
        </div>
        <ActionInsight calculatorId="comprehensive-property-tax" amount={result.total} />
      </>
      )}
    </CalculatorLayout>
  );
}
