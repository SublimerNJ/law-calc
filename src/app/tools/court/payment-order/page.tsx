'use client';

import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';
import { calculateStampFee, civilCost, SERVICE_FEE_UNIT } from '@/lib/calc/court-cost';

const UNREALISTIC_LIMIT = 100_000_000_000;

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

interface CalcResult {
  paymentOrderStampFee: number;
  lawsuitStampFee: number;
  serviceFee: number;
  total: number;
  savings: number;
  totalParties: number;
  debtors: number;
}

export default function PaymentOrderPage() {
  const tool = TOOLS.find((t) => t.id === 'payment-order')!;
  const category = CATEGORIES.find((c) => c.id === 'court')!;

  const [amountRaw, setAmountRaw] = useState('');
  const [debtors, setDebtors] = useState('1');
  const [result, setResult] = useState<CalcResult | null>(null);
  const [error, setError] = useState('');
  const [warning, setWarning] = useState('');

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/,/g, '');
    if (!/^\d*$/.test(raw) || !Number.isSafeInteger(Number(raw))) {
      e.stopPropagation();
      setResult(null);
      setError('금액은 원 단위 숫자로만 입력하세요.');
      return;
    }
    setAmountRaw(raw);
  };

  const handleCalculate = () => {
    setError('');
    setWarning('');

    const numAmount = parseInt(amountRaw, 10);
    const numDebtors = Number(debtors);

    if (!amountRaw || isNaN(numAmount)) {
      setError('청구금액을 입력해주세요.');
      setResult(null);
      return;
    }
    if (numAmount <= 0) {
      setError('금액은 0보다 커야 합니다.');
      setResult(null);
      return;
    }
    if (!Number.isSafeInteger(numDebtors) || numDebtors < 1 || numDebtors > 1_000_000) {
      setError('채무자 수는 1~1,000,000 사이의 정수로 입력하세요.');
      setResult(null);
      return;
    }

    if (numAmount > UNREALISTIC_LIMIT) {
      setWarning('입력값이 비현실적으로 큽니다. 확인해주세요.');
    }

    const totalParties = 1 + numDebtors;
    const lawsuitStampFee = calculateStampFee(numAmount);
    const { stamp: paymentOrderStampFee, service: serviceFee, total } = civilCost(numAmount, totalParties, 'payment-order');
    const savings = lawsuitStampFee - paymentOrderStampFee;

    setResult({ paymentOrderStampFee, lawsuitStampFee, serviceFee, total, savings, totalParties, debtors: numDebtors });
  };

  const displayAmount = amountRaw ? parseInt(amountRaw, 10).toLocaleString('ko-KR') : '';

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setAmountRaw(i ? '1000000' : '20000000');
      setDebtors(i ? '2' : '1');
      setResult(null);
      setError('');
      setWarning('');
    }}>
      <div className="space-y-6">
        {/* Input */}
        <div className="premium-card p-6 space-y-5" onChange={() => { setResult(null); setError(''); setWarning(''); }}>
          <h2 className="text-lg font-semibold text-slate-900">지급명령 비용 계산</h2>
          <p className="text-xs text-gray-500">
            서면 접수 1건, 채권자 1명을 기준으로 합니다.
          </p>

          <div>
            <label htmlFor="payment-order-1" className="block text-sm text-slate-600 mb-1">
              청구금액 (원) <span className="text-red-500">(필수)</span>
            </label>
            <input
              id="payment-order-1"
              type="text"
              inputMode="numeric"
              value={displayAmount}
              onChange={handleAmountChange}
              placeholder="예: 10,000,000"
              className="w-full rounded-lg bg-[var(--color-surface-200)] border border-[var(--color-border-default)] px-4 py-2.5 text-slate-900 focus:outline-none focus:border-[var(--color-brand-primary)]"
            />
          </div>

          <div>
            <label htmlFor="payment-order-2" className="block text-sm text-slate-600 mb-1">채무자 수</label>
            <input
              id="payment-order-2"
              type="number"
              min={1}
              value={debtors}
              onChange={(e) => setDebtors(e.target.value)}
              className="w-full rounded-lg bg-[var(--color-surface-200)] border border-[var(--color-border-default)] px-4 py-2.5 text-slate-900 focus:outline-none focus:border-[var(--color-brand-primary)]"
            />
            <p className="text-xs text-gray-600 mt-1">
              같은 신청서에 적을 채무자를 모두 셉니다. 별건은 따로 계산하세요.
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200">
              <p className="text-sm text-red-700" role="alert">{error}</p>
            </div>
          )}
          {warning && (
            <div className="p-3 rounded-lg bg-orange-50 border border-orange-200">
              <p className="text-sm text-orange-500">{warning}</p>
            </div>
          )}

          <button data-calculate
            onClick={handleCalculate}
            className="w-full py-3 rounded-lg font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: category.color }}
          >
            계산하기
          </button>
        </div>

        {/* Results */}
        {result && (
          <>
            <div className="premium-card p-6 space-y-4">
              <h2 className="text-lg font-semibold text-slate-900">계산 결과</h2>

              {result.total === 0 && (
                <div className="p-3 rounded-lg bg-gray-50 border border-gray-200">
                  <p className="text-sm text-gray-600">해당 조건에서는 비용이 발생하지 않습니다.</p>
                </div>
              )}

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">지급명령 인지대 (소송 인지대의 1/10, 최소 1,000원)</span>
                  <span className="text-slate-900">{formatNumber(result.paymentOrderStampFee)}원</span>
                </div>
                <div className="flex justify-between text-xs text-gray-600">
                  <span>참고: 소송 인지대</span>
                  <span>{formatNumber(result.lawsuitStampFee)}원</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">송달료 ({result.totalParties}명 x 6회 x {formatNumber(SERVICE_FEE_UNIT)}원)</span>
                  <span className="text-slate-900">{formatNumber(result.serviceFee)}원</span>
                </div>
                <hr className="border-[var(--color-border-subtle)]" />
                <div className="flex justify-between">
                  <span className="text-slate-900 font-semibold">합계</span>
                  <span className="text-xl font-bold text-[var(--color-brand-primary)]">
                    {formatNumber(result.total)}원
                  </span>
                </div>
              </div>

              {/* Savings */}
              <div className="rounded-lg bg-[var(--color-surface-200)] p-4">
                <p className="text-sm text-green-600">
                  소송으로 전부 넘어갈 때 보정할 인지 차액 {formatNumber(result.savings)}원
                </p>
              </div>
            </div>

            {/* Formula */}
            <div className="premium-card p-6 space-y-3">
              <h3 className="text-sm font-semibold text-slate-600">계산식</h3>
              <pre className="font-mono text-xs text-slate-600 bg-[var(--color-surface-200)] rounded-lg p-3 whitespace-pre-wrap">
{`소송인지대: ${formatNumber(result.lawsuitStampFee)}원
1/10 적용 후 최저액·단수 처리 ${formatNumber(result.paymentOrderStampFee)}원
+ 송달료: ${formatNumber(result.serviceFee)}원
= 합계: ${formatNumber(result.total)}원`}
              </pre>
            </div>
            
            <ActionInsight calculatorId="payment-order" amount={result.total} />
          </>
        )}

        {/* Info */}
        <div className="premium-card p-6 space-y-3">
          <h3 className="text-sm font-semibold text-slate-600">지급명령 안내</h3>
          <ul className="text-xs text-gray-500 space-y-1 list-disc list-inside">
            <li>적법한 이의가 있으면 그 범위에서 소송으로 이행</li>
            <li>지급명령이 확정되면 확정판결과 같은 효력</li>
            <li>금전 기타 대체물, 유가증권의 일정 수량 지급 청구에 한함</li>
            <li>송달료: 당사자 1인당 6회분 (송달료규칙의 시행에 따른 업무처리요령 별표 1)</li>
          </ul>
          <p className="text-xs text-gray-500 mt-3">
            본 계산기는 참고용이며, 실제 비용은 법원의 판단에 따릅니다
          </p>
        </div>
      </div>
    </CalculatorLayout>
  );
}
