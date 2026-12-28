'use client';

import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';
import { calculateInheritanceTax } from '@/lib/calc/inheritance-tax';

const tool = TOOLS.find(t => t.id === 'inheritance-tax')!;
const category = CATEGORIES.find(c => c.id === 'family')!;

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

function parseInput(value: string): number {
  const num = parseInt(value.replace(/[^0-9]/g, ''), 10);
  return isNaN(num) ? 0 : num;
}

export default function InheritanceTaxPage() {
  const [grossEstate, setGrossEstate] = useState('');
  const [hasSpouse, setHasSpouse] = useState(false);
  const [funeralExpenses, setFuneralExpenses] = useState('');
  const [debts, setDebts] = useState('');
  const [result, setResult] = useState<ReturnType<typeof calculateInheritanceTax> | null>(null);
  const [error, setError] = useState('');
  const [warning, setWarning] = useState('');

  const handleNumberInput = (setter: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/,/g, '');
    if (/^\d*$/.test(raw) && Number.isSafeInteger(Number(raw))) setter(raw);
    else { e.stopPropagation(); setResult(null); setError('원 단위 정수만 입력하세요.'); }
  };

  const displayValue = (raw: string) => raw ? parseInt(raw).toLocaleString('ko-KR') : '';

  const handleCalculate = () => {
    setError('');
    setWarning('');

    if (grossEstate === '') {
      setError('상속재산 총액을 입력해주세요.');
      setResult(null);
      return;
    }

    const estate = parseInput(grossEstate);
    if (estate <= 0) {
      setError('상속재산 총액은 0보다 커야 합니다.');
      setResult(null);
      return;
    }

    if (estate > 1_000_000_000_000) {
      setWarning('입력값이 1조원을 초과합니다. 입력 단위(원)를 확인해주세요.');
    }

    setResult(calculateInheritanceTax(estate, hasSpouse, parseInput(funeralExpenses), parseInput(debts)));
  };

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setGrossEstate('1110000000');
      setHasSpouse(Boolean(i));
      setFuneralExpenses('18000000');
      setDebts('0');
      setResult(null);
      setError('');
      setWarning('');
    }}>
      <div className="premium-card p-6 mb-4" onChange={() => { setResult(null); setError(''); setWarning(''); }}>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">거주자 상속세 계산</h2>

        <p className="mb-4 text-sm text-slate-700">일괄공제 5억 원을 적용할 수 있고 사전증여가 없는 경우만 계산합니다. 배우자 단독 상속은 제외합니다.</p>
        <div className="mb-4">
          <label htmlFor="inheritance-tax-1" className="block text-sm text-slate-600 mb-2">
            총 상속재산가액 (원) <span className="text-red-500 font-semibold">*</span> <span className="text-xs text-slate-400">(필수)</span>
          </label>
          <input
              id="inheritance-tax-1"
            type="text"
            inputMode="numeric"
            value={displayValue(grossEstate)}
            onChange={handleNumberInput(setGrossEstate)}
            placeholder="예: 1,000,000,000"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
          {grossEstate && <p className="text-xs text-gray-500 mt-1">{displayValue(grossEstate)}원</p>}
        </div>

        <div className="mb-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={hasSpouse}
              onChange={e => setHasSpouse(e.target.checked)}
              className="accent-[#ec4899] w-4 h-4"
            />
            <span className="text-sm text-slate-600">배우자와 공동상속하며 배우자공제 5억 원만 적용</span>
          </label>
        </div>

        <div className="mb-4">
          <label htmlFor="inheritance-tax-2" className="block text-sm text-slate-600 mb-2">직접 장례비 (원, 500만~1,000만 원 공제) <span className="text-xs text-slate-400">(선택)</span></label>
          <input
              id="inheritance-tax-2"
            type="text"
            inputMode="numeric"
            value={displayValue(funeralExpenses)}
            onChange={handleNumberInput(setFuneralExpenses)}
            placeholder="비우면 500만 원 공제"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
        </div>

        <div className="mb-6">
          <label htmlFor="inheritance-tax-3" className="block text-sm text-slate-600 mb-2">채무/공과금 (원) <span className="text-xs text-slate-400">(선택)</span></label>
          <input
              id="inheritance-tax-3"
            type="text"
            inputMode="numeric"
            value={displayValue(debts)}
            onChange={handleNumberInput(setDebts)}
            placeholder="선택 입력"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
        </div>

        {error && <p role="alert" className="text-red-700 text-sm mb-3">{error}</p>}
        {warning && <p className="text-orange-500 text-sm mb-3">{warning}</p>}

        <button data-calculate
          onClick={handleCalculate}
          className="w-full py-3 rounded-lg font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: category.color }}
        >
          계산하기
        </button>
      </div>

      {result !== null && (
        <>
        <div className="premium-card p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">계산 결과</h2>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-slate-600 mb-1">과세가액</p>
              <p className="text-lg text-slate-900">{formatNumber(result.taxableBase)}원</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">공제 합계</p>
              <p className="text-lg text-slate-900">{formatNumber(result.totalDeduction)}원</p>
              <p className="text-xs text-gray-500 mt-1">
                일괄공제 5억 원{hasSpouse ? '과 배우자공제 5억 원' : ''}을 과세가액 한도에서 적용
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">과세표준</p>
              <p className="text-lg text-slate-900">{formatNumber(result.taxableAmount)}원</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">적용세율</p>
              <p className="text-lg text-slate-900">{result.rate}%</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">산출세액</p>
              {result.tax === 0 ? (
                <p className="text-sm text-gray-500 mt-1">가정한 과세표준이 50만 원 미만이어서 산출세액은 0원입니다.</p>
              ) : (
                <p className="text-2xl font-bold" style={{ color: category.color }}>
                  {formatNumber(result.tax)}원
                </p>
              )}
            </div>
          </div>

          <div className="mb-4 mt-4">
            <p className="text-sm text-slate-600 mb-2">계산식</p>
            <pre className="text-xs text-slate-600 bg-white p-3 rounded-lg whitespace-pre-wrap font-mono glassmorphism glass-panel">
              {`총 상속재산  ${formatNumber(parseInput(grossEstate))}원
− 채무·공과금  ${formatNumber(parseInput(debts))}원
− 장례비 공제  ${formatNumber(result.funeralDeduction)}원
= 과세가액     ${formatNumber(result.taxableBase)}원
− 상속공제     ${formatNumber(result.totalDeduction)}원
= 과세표준     ${formatNumber(result.taxableAmount)}원
× 세율         ${result.rate}%
− 누진공제     ${formatNumber(result.credit)}원
= 산출세액     ${formatNumber(result.tax)}원`}
            </pre>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200">
            <p className="text-xs text-gray-500">
              법적 근거: 상속세 및 증여세법 제18조(기초공제), 제19조(배우자공제), 제21조(일괄공제), 제26조(세율)
            </p>
          </div>

          <div className="mt-3 p-3 bg-teal-50 border border-teal-100 rounded-lg">
            <p className="text-xs text-slate-600">
              금융재산 공제, 세대생략 할증, 신고세액공제 등을 반영하기 전 금액입니다.
            </p>
          </div>
        </div>

        <ActionInsight calculatorId="inheritance-tax" amount={result.tax} />
        </>
      )}
    </CalculatorLayout>
  );
}
