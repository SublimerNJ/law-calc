'use client';

import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';

const tool = TOOLS.find(t => t.id === 'late-payment')!;
const category = CATEGORIES.find(c => c.id === 'debt')!;

function calculateLatePayment(principal: number, days: number, ratePercent: number): number {
  return Math.floor(principal * ratePercent * days / 36_500);
}

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

function getToday(): string {
  return new Date().toISOString().split('T')[0];
}

export default function LatePaymentPage() {
  const [principal, setPrincipal] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState(getToday());
  const [isLawsuit, setIsLawsuit] = useState(false);
  const [isCommercial, setIsCommercial] = useState(false);
  const [result, setResult] = useState<{
    principal: number;
    days: number;
    civilInterest: number;
    commercialInterest: number;
    lawsuitInterest: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  const handlePrincipalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPrincipal(e.target.value.replace(/[^0-9]/g, ''));
  };

  const handleCalculate = () => {
    setError(null);
    setWarning(null);
    const p = parseInt(principal, 10);

    if (!principal || !Number.isSafeInteger(p) || p <= 0) {
      setError('원금을 입력해주세요.');
      setResult(null);
      return;
    }

    if (!startDate || !endDate) {
      setError('기간을 계산할 두 날짜를 입력하세요.');
      setResult(null);
      return;
    }

    if (p > 999_000_000_000_000) {
      setWarning('원금이 999조원을 초과합니다. 입력값을 확인해주세요.');
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    if (start > end) {
      setError('종료일은 시작일 이후여야 합니다.');
      setResult(null);
      return;
    }

    const days = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    setResult({
      principal: p,
      days,
      civilInterest: calculateLatePayment(p, days, 5),
      commercialInterest: calculateLatePayment(p, days, 6),
      lawsuitInterest: calculateLatePayment(p, days, 12),
    });
  };

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setPrincipal('3650000');
      setStartDate(i === 0 ? '2026-04-01' : '2026-05-01');
      setEndDate(i === 0 ? '2026-05-01' : '2026-05-11');
      setIsCommercial(false);
      setIsLawsuit(i === 1);
      setResult(null);
      setError(null);
      setWarning(null);
    }}>
      <div className="premium-card p-6 mb-4" onChange={() => { setResult(null); setWarning(null); setError(null); }}>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">계산 정보 입력</h2>

        <div className="mb-4">
          <label className="block text-sm text-slate-600 mb-2">원금 (원) *</label>
          <input
            type="text"
            inputMode="numeric"
            value={principal ? parseInt(principal).toLocaleString('ko-KR') : ''}
            onChange={handlePrincipalChange}
            placeholder="예: 10,000,000"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
          {principal && (
            <p className="text-xs text-gray-500 mt-1">
              {parseInt(principal).toLocaleString('ko-KR')}원
            </p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-sm text-slate-600 mb-2">이자 계산 시작일의 전날 (제외) *</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm text-slate-600 mb-2">마지막 날 (포함) *</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
        </div>

        <div className="mb-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={isCommercial}
              onChange={(e) => setIsCommercial(e.target.checked)}
              className="w-4 h-4 accent-[#06b6d4]"
            />
            <span className="text-sm text-slate-600">상사 채권 여부 (상법 제54조 연 6%)</span>
          </label>
        </div>

        <div className="mb-6">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={isLawsuit}
              onChange={(e) => setIsLawsuit(e.target.checked)}
              className="w-4 h-4 accent-[#06b6d4]"
            />
            <span className="text-sm text-slate-600">이 구간은 소송촉진법상 연 12%로 비교</span>
          </label>
          <p className="text-xs text-gray-500 mt-1 ml-7">소장 부본 등이 송달된 다음 날부터 적용되는지 판결 주문을 확인하세요. 이율이 달라지는 구간은 분리해 입력하세요.</p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}
        {warning && <p className="text-orange-500 text-sm mb-3">{warning}</p>}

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

          {result.days === 0 && (
            <div className="mb-4 p-3 rounded-lg bg-teal-50 border border-blue-200">
              <p className="text-sm text-teal-800">시작일과 종료일이 같아 지연일수가 0일입니다. 이자가 발생하지 않습니다.</p>
            </div>
          )}

          <div className="mb-4 rounded-xl bg-teal-50 p-4">
            <p className="text-sm text-teal-900">선택한 이율로 계산한 원금과 이자의 합계</p>
            <p className="text-xl font-bold text-teal-900">
              {formatNumber(result.principal + (isLawsuit ? result.lawsuitInterest : isCommercial ? result.commercialInterest : result.civilInterest))}원
            </p>
            <p className="mt-1 text-xs text-slate-700">아래 세 이율은 비교용입니다. 한 구간에는 선택한 이율 하나만 반영합니다.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 mb-4">
            <div>
              <p className="text-sm text-slate-600 mb-1">민사 법정이자 (연 5%) — 민법 제379조</p>
              <p className={`text-2xl font-bold ${isLawsuit || isCommercial ? 'text-slate-400' : ''}`} style={!isLawsuit && !isCommercial ? { color: category.color } : undefined}>
                {formatNumber(result.civilInterest)}원
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">상사 법정이자 (연 6%) — 상법 제54조</p>
              <p className={`text-2xl font-bold ${!isCommercial || isLawsuit ? 'text-slate-400' : ''}`} style={isCommercial && !isLawsuit ? { color: category.color } : undefined}>
                {formatNumber(result.commercialInterest)}원
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">소송촉진법 지연이자 (연 12%) — 소송촉진 등에 관한 특례법 제3조</p>
              <p className={`text-2xl font-bold ${!isLawsuit ? 'text-slate-400' : ''}`} style={isLawsuit ? { color: category.color } : undefined}>
                {formatNumber(result.lawsuitInterest)}원
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-slate-600 mb-1">원금</p>
              <p className="text-lg text-slate-900">{formatNumber(result.principal)}원</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">지연일수</p>
              <p className="text-lg text-slate-900">{formatNumber(result.days)}일</p>
            </div>
          </div>

          <div className="mb-4">
            <p className="text-sm text-slate-600 mb-2">계산식</p>
            <pre className="text-xs text-slate-600 bg-white p-3 rounded-lg whitespace-pre-wrap font-mono glassmorphism glass-panel">
              {`원금 × 지연이율 × 일수 ÷ 365 = 지연손해금

민사 법정이자 (연 5%, 민법 제379조)
  = ${formatNumber(result.principal)}원 × 5% × ${result.days}일 ÷ 365 = ${formatNumber(result.civilInterest)}원

상사 법정이자 (연 6%, 상법 제54조)
  = ${formatNumber(result.principal)}원 × 6% × ${result.days}일 ÷ 365 = ${formatNumber(result.commercialInterest)}원

소송촉진법 지연이자 (연 12%, 소송촉진 등에 관한 특례법 제3조)
  = ${formatNumber(result.principal)}원 × 12% × ${result.days}일 ÷ 365 = ${formatNumber(result.lawsuitInterest)}원`}
            </pre>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200">
            <p className="text-xs text-gray-500">
              법적 근거: 민법 제379조(법정이율 연 5%), 상법 제54조(상사 법정이율 연 6%), 소송촉진 등에 관한 특례법 제3조(연 12%)
            </p>
          </div>
        </div>
      )}


      <div className="premium-card p-6 mt-4">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">지연손해금 청구 방법</h2>
        <ol className="space-y-3">
          {[
            { color: '#06b6d4', text: '내용증명으로 지급 최고' },
            { color: '#3b82f6', text: '지급명령 신청 (법원, 인지대 1/10)' },
            { color: '#f59e0b', text: '확정 후 강제집행' },
            { color: '#10b981', text: '채권시효: 일반 10년, 상사 5년' },
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-slate-900"
                style={{ backgroundColor: item.color }}
              >
                {i + 1}
              </span>
              <span className="text-sm text-slate-600">{item.text}</span>
            </li>
          ))}
        </ol>
      </div>
      {result !== null && (
        <div className="mt-6">
          <ActionInsight
            calculatorId="late-payment"
            amount={result.principal + (isLawsuit ? result.lawsuitInterest : isCommercial ? result.commercialInterest : result.civilInterest)}
          />
        </div>
      )}

    </CalculatorLayout>
  );
}
