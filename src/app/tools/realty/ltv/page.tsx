'use client';

import { ActionInsight } from '@/components/ui/ActionInsight';
import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';

const tool = TOOLS.find(t => t.id === 'ltv')!;
const category = CATEGORIES.find(c => c.id === 'realty')!;

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

export default function LtvPage() {
  const [housePrice, setHousePrice] = useState('');
  const [loanAmount, setLoanAmount] = useState('');
  const [ratio, setRatio] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [result, setResult] = useState<{
    ltv: number;
    comparisonRate: number;
    maxLoan: number;
    isOver: boolean;
  } | null>(null);

  const handleNumberChange = (setter: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setter(e.target.value.replace(/[^0-9]/g, ''));
  };

  const handleCalculate = () => {
    setError(null);
    setWarning(null);

    const price = parseInt(housePrice, 10);
    const loan = parseInt(loanAmount, 10);

    if (!housePrice || !price || price <= 0) {
      setError('주택 가격을 입력해주세요.');
      setResult(null);
      return;
    }
    if (!loanAmount || !loan || loan <= 0) {
      setError('대출 희망 금액을 입력해주세요.');
      setResult(null);
      return;
    }

    if (price > 5_000_000_000) {
      setWarning('주택 가격이 50억원을 초과합니다. 입력값을 확인해주세요.');
    } else if (loan > price) {
      setWarning('대출 희망 금액이 주택 가격을 초과합니다. LTV가 100%를 넘을 수 있습니다.');
    }

    const comparison = Number(ratio);
    if (!ratio || !Number.isFinite(comparison) || comparison < 0 || comparison > 100) {
      setError('비교할 비율을 0~100% 사이로 입력하세요.');
      setResult(null);
      return;
    }
    const ltv = (loan / price) * 100;
    const maxLoan = Math.floor(price * comparison / 100);

    setResult({
      ltv: Math.round(ltv * 10) / 10,
      comparisonRate: comparison,
      maxLoan,
      isOver: ltv > comparison,
    });
  };

  return (
    <CalculatorLayout
      tool={tool}
      category={category}
      onExample={(i) => {
        setHousePrice(i === 0 ? '500000000' : '450000000');
        setLoanAmount('300000000');
        setRatio('60');
        setResult(null);
        setError(null);
        setWarning(null);
      }}
    >
      <div className="premium-card p-6 mb-4" onChange={() => { setResult(null); setError(null); setWarning(null); }}>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">계산 정보 입력</h2>

        <div className="mb-4">
          <label htmlFor="ltv-price" className="block text-sm text-slate-600 mb-2">주택 담보 평가액 (원) <span className="text-red-500">*</span></label>
          <input id="ltv-price"
            type="text"
            inputMode="numeric"
            value={housePrice ? parseInt(housePrice).toLocaleString('ko-KR') : ''}
            onChange={handleNumberChange(setHousePrice)}
            placeholder="예: 500,000,000"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
          {housePrice && (
            <p className="text-xs text-gray-500 mt-1">
              {formatNumber(parseInt(housePrice))}원
            </p>
          )}
        </div>

        <div className="mb-4">
          <label htmlFor="ltv-loan" className="block text-sm text-slate-600 mb-2">대출 희망 금액 (원) <span className="text-red-500">*</span></label>
          <input id="ltv-loan"
            type="text"
            inputMode="numeric"
            value={loanAmount ? parseInt(loanAmount).toLocaleString('ko-KR') : ''}
            onChange={handleNumberChange(setLoanAmount)}
            placeholder="예: 200,000,000"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
          {loanAmount && (
            <p className="text-xs text-gray-500 mt-1">
              {formatNumber(parseInt(loanAmount))}원
            </p>
          )}
        </div>

        <div className="mb-6">
          <label htmlFor="compare-rate" className="block text-sm text-slate-600 mb-2">비교할 LTV 비율 (%) *</label>
          <input id="compare-rate" type="number" min="0" max="100" step="any" inputMode="decimal"
            placeholder="금융회사에서 확인한 비율" value={ratio} onChange={e => setRatio(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-4 py-3" />
          <p className="mt-2 text-xs text-slate-600">지역과 대출 조건에 따라 달라지는 비율입니다. 계산 결과는 승인 여부를 뜻하지 않습니다.</p>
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
        <div className="premium-card p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">계산 결과</h2>

          <div className="mb-4">
            <p className="text-sm text-slate-600 mb-1">현재 LTV</p>
            <p className="text-2xl font-bold" style={{ color: category.color }}>
              {result.ltv.toFixed(1)}%
            </p>
          </div>

          <div className="mb-4">
            <p className="text-sm text-slate-600 mb-1">비교 기준 LTV</p>
            <p className="text-lg text-slate-900">{result.comparisonRate}%</p>
          </div>

          <div className="mb-4">
            <p className="text-sm text-slate-600 mb-1">입력한 비율에 해당하는 금액</p>
            <p className="text-lg text-slate-900">{formatNumber(result.maxLoan)}원</p>
          </div>

          <div className="mb-4">
            <p className="text-sm text-slate-600 mb-1">비율 비교</p>
            {result.isOver ? (
              <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold bg-red-100 text-red-700">
                입력한 비율보다 높습니다
              </span>
            ) : (
              <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-700">
                입력한 비율 이내입니다
              </span>
            )}
          </div>

          <div className="mb-4">
            <p className="text-sm text-slate-600 mb-2">계산식</p>
            <pre className="text-xs text-slate-600 bg-white p-3 rounded-lg whitespace-pre-wrap font-mono glassmorphism glass-panel">
              {`주택가격 × LTV비율 = 비교 금액

현재 LTV = 대출금액 ÷ 주택가격 × 100
비교 금액 = 주택가격 × 비교 LTV(${result.comparisonRate}%) ÷ 100
              = ${formatNumber(result.maxLoan)}원`}
            </pre>
          </div>

        </div>
      )}

      {result && <ActionInsight calculatorId="ltv" />}
    </CalculatorLayout>
  );
}
