'use client';

import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';
import { civilCost, SERVICE_FEE_UNIT } from '@/lib/calc/court-cost';

const tool = TOOLS.find(t => t.id === 'civil-mediation')!;
const category = CATEGORIES.find(c => c.id === 'court')!;

const MAX_AMOUNT = 100_000_000_000;

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

interface Result {
  lawsuitStampFee: number;
  mediationStampFee: number;
  serviceFee: number;
  total: number;
  savings: number;
  rounds: number;
  lawsuitRounds: number;
}

export default function CivilMediationPage() {
  const [amount, setAmount] = useState('');
  const [parties, setParties] = useState('2');
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState('');
  const [warning, setWarning] = useState('');

  const handleCalculate = () => {
    setError('');
    setWarning('');
    setResult(null);

    // INPUT-02: 필수 필드 비어있으면 안내
    if (!amount.trim()) {
      setError('조정 신청 금액을 입력해주세요.');
      return;
    }

    const val = parseInt(amount.replace(/,/g, ''), 10);

    // INPUT-01: 음수/0 → 에러
    if (!val || val <= 0) {
      setError('금액은 0보다 커야 합니다.');
      return;
    }

    // INPUT-03: 비현실 값 경고
    if (val > MAX_AMOUNT) {
      setWarning('입력값이 비현실적으로 큽니다. 확인해주세요.');
    }

    const count = Number(parties);
    if (!Number.isSafeInteger(count) || count < 2 || count > 1_000_000) {
      setError('당사자 수는 2~1,000,000 사이의 정수로 입력하세요.');
      return;
    }
    const lawsuit = civilCost(val, count, 1);
    const mediation = civilCost(val, count, 'civil-mediation');
    setResult({
      lawsuitStampFee: lawsuit.stamp, mediationStampFee: mediation.stamp,
      serviceFee: mediation.service, total: mediation.total, savings: lawsuit.total - mediation.total,
      rounds: mediation.rounds, lawsuitRounds: lawsuit.rounds,
    });
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/,/g, '');
    if (!/^\d*$/.test(raw) || !Number.isSafeInteger(Number(raw))) {
      e.stopPropagation();
      setResult(null);
      setError('금액은 원 단위 숫자로만 입력하세요.');
      return;
    }
    setAmount(raw);
    setError('');
    setWarning('');
  };

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setAmount(i ? '50000000' : '20000000');
      setParties(i ? '3' : '2');
      setResult(null);
      setError('');
      setWarning('');
    }}>
      <div className="premium-card p-6 mb-4" onChange={() => { setResult(null); setError(''); setWarning(''); }}>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">민사조정 서면 접수 1건</h2>

        <div className="mb-4">
          <label htmlFor="civil-mediation-1" className="block text-sm text-slate-600 mb-2">
            조정 신청 금액 (원) <span className="text-red-500">*</span>
          </label>
          <input
              id="civil-mediation-1"
            type="text"
            inputMode="numeric"
            value={amount ? parseInt(amount).toLocaleString('ko-KR') : ''}
            onChange={handleAmountChange}
            placeholder="예: 50,000,000"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
          {amount && !error && (
            <p className="text-xs text-gray-500 mt-1">
              {formatNumber(parseInt(amount))}원
            </p>
          )}
        </div>

        <div className="mb-6">
          <label htmlFor="civil-mediation-2" className="block text-sm text-slate-600 mb-2">당사자 수 (신청인과 피신청인 합계)</label>
          <input
              id="civil-mediation-2"
            type="number"
            min={2}
            value={parties}
            onChange={e => setParties(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200">
            <p className="text-sm text-red-700" role="alert">{error}</p>
          </div>
        )}
        {warning && (
          <div className="mb-4 p-3 rounded-lg bg-orange-50 border border-orange-200">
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

      {result !== null && (
        <>
        <div className="premium-card p-6 mb-4">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">계산 결과</h2>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-slate-600 mb-1">조정신청 인지대 (소송 인지액의 1/10, 최소 1,000원)</p>
              {result.mediationStampFee === 0 ? (
                <p className="text-base text-slate-600">해당 조건에서는 비용이 발생하지 않습니다.</p>
              ) : (
                <p className="text-2xl font-bold" style={{ color: category.color }}>
                  {formatNumber(result.mediationStampFee)}원
                </p>
              )}
            </div>

            <div>
              <p className="text-sm text-slate-600 mb-1">송달료 ({parties}명 × {result.rounds}회 × {formatNumber(SERVICE_FEE_UNIT)}원)</p>
              <p className="text-lg text-slate-900">{formatNumber(result.serviceFee)}원</p>
            </div>

            <div className="pt-4 border-t border-slate-200">
              <p className="text-sm text-slate-600 mb-1">합계</p>
              {result.total === 0 ? (
                <p className="text-base text-slate-600">해당 조건에서는 비용이 발생하지 않습니다.</p>
              ) : (
                <p className="text-2xl font-bold" style={{ color: category.color }}>
                  {formatNumber(result.total)}원
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-slate-200">
              <p className="text-sm text-slate-600 mb-1">같은 금액의 1심 소송과 비교한 초기 비용 차이</p>
              <p className="text-lg font-semibold text-green-600">
                {formatNumber(result.savings)}원
              </p>
              <p className="text-xs text-gray-500 mt-1">
                1심 인지액 {formatNumber(result.lawsuitStampFee)}원과 1인당 송달료 {result.lawsuitRounds}회분을 더한 금액과 비교했습니다.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200">
            <p className="text-sm font-semibold text-slate-600 mb-2">계산식</p>
            <pre className="font-mono text-xs text-slate-600 bg-white rounded-lg p-3 whitespace-pre-wrap glassmorphism glass-panel">
{`소송인지대: ${formatNumber(result.lawsuitStampFee)}원
1/10 적용 후 최저액·단수 처리 ${formatNumber(result.mediationStampFee)}원
+ 송달료: ${formatNumber(result.serviceFee)}원 (${parties}명 × ${result.rounds}회 × ${formatNumber(SERVICE_FEE_UNIT)}원)
= 합계: ${formatNumber(result.total)}원`}
            </pre>
          </div>

          <div className="mt-4 space-y-2">
            <p className="text-xs text-gray-500">
              조정 성립 시 재판상 화해와 동일한 효력(집행권원)
            </p>
            <p className="text-xs text-gray-500">
              조정 불성립 시 소송으로 이행, 차액 인지대 추가 납부
            </p>
            <p className="text-xs text-gray-500 mt-2">
              법적 근거: 민사조정규칙 제3조, 민사소송등인지법 제2조
            </p>
            <p className="text-xs text-gray-500">
              송달료: 2026년 7월부터 1회 {formatNumber(SERVICE_FEE_UNIT)}원 | 조정사건 {result.rounds}회분 예납
            </p>
          </div>
        </div>

        <ActionInsight calculatorId="civil-mediation" amount={result.total} />
        </>
      )}
    </CalculatorLayout>
  );
}
