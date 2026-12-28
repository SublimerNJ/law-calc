'use client';

import { ActionInsight } from '@/components/ui/ActionInsight';
import { useState } from 'react';
import Link from 'next/link';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';

const tool = TOOLS.find(t => t.id === 'dsr')!;
const category = CATEGORIES.find(c => c.id === 'realty')!;

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

function parseNum(s: string): number {
  return parseInt(s.replace(/[^0-9]/g, ''), 10) || 0;
}

export default function DsrPage() {
  const [income, setIncome] = useState('');
  const [mortgage, setMortgage] = useState('');
  const [credit, setCredit] = useState('');
  const [other, setOther] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [result, setResult] = useState<{
    dsr: number;
    annualRepayment: number;
    annualIncome: number;
    bankOk: boolean;
    nonBankOk: boolean;
  } | null>(null);

  const handleNumberInput = (setter: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setter(e.target.value.replace(/[^0-9]/g, ''));
  };

  const displayValue = (raw: string) => raw ? parseInt(raw).toLocaleString('ko-KR') : '';

  const handleCalculate = () => {
    setError(null);
    setWarning(null);

    const annualIncome = parseNum(income);
    if (!income || annualIncome <= 0) {
      setError('연소득을 입력해주세요.');
      setResult(null);
      return;
    }

    if (annualIncome > 1_000_000_000) {
      setWarning('연소득이 10억원을 초과합니다. 입력값을 확인해주세요.');
    }

    const monthlyTotal = parseNum(mortgage) + parseNum(credit) + parseNum(other);
    const monthlyIncome = annualIncome / 12;
    if (annualIncome <= 1_000_000_000 && monthlyTotal > monthlyIncome) {
      setWarning('월 상환액 합계가 월 소득을 초과합니다. 입력값을 확인해주세요.');
    }

    const annualRepayment = monthlyTotal * 12;
    const dsr = (annualRepayment / annualIncome) * 100;

    setResult({
      dsr: Math.round(dsr * 10) / 10,
      annualRepayment,
      annualIncome,
      bankOk: dsr <= 40,
      nonBankOk: dsr <= 50,
    });
  };

  return (
    <CalculatorLayout
      tool={tool}
      category={category}
      onExample={(i) => {
        setIncome('60000000');
        setMortgage('1200000');
        setCredit(i === 0 ? '300000' : '0');
        setOther('0');
        setResult(null);
        setError(null);
        setWarning(null);
      }}
    >
      <div className="premium-card p-6 mb-4" onChange={() => { setResult(null); setError(null); setWarning(null); }}>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">DSR 계산 정보 입력</h2>

        <div className="mb-4">
          <label htmlFor="dsr-income" className="block text-sm text-slate-600 mb-2">연소득 (원) <span className="text-red-500">*</span></label>
          <input id="dsr-income"
            type="text"
            inputMode="numeric"
            value={displayValue(income)}
            onChange={handleNumberInput(setIncome)}
            placeholder="예: 60,000,000"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
          {income && <p className="text-xs text-gray-500 mt-1">{formatNumber(parseNum(income))}원</p>}
        </div>

        <div className="mb-4">
          <label htmlFor="dsr-mortgage" className="block text-sm text-slate-600 mb-2">주택담보대출 월 상환액 (원)</label>
          <input id="dsr-mortgage"
            type="text"
            inputMode="numeric"
            value={displayValue(mortgage)}
            onChange={handleNumberInput(setMortgage)}
            placeholder="없으면 0"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="dsr-credit" className="block text-sm text-slate-600 mb-2">신용대출 월 상환액 (원)</label>
          <input id="dsr-credit"
            type="text"
            inputMode="numeric"
            value={displayValue(credit)}
            onChange={handleNumberInput(setCredit)}
            placeholder="없으면 0"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
        </div>

        <div className="mb-6">
          <label htmlFor="dsr-other" className="block text-sm text-slate-600 mb-2">기타 대출 월 상환액 (원)</label>
          <input id="dsr-other"
            type="text"
            inputMode="numeric"
            value={displayValue(other)}
            onChange={handleNumberInput(setOther)}
            placeholder="없으면 0"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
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

          <div className="mb-6 text-center">
            <p className="text-sm text-slate-600 mb-1">DSR (총부채원리금상환비율)</p>
            <p className="text-4xl font-bold" style={{ color: category.color }}>
              {result.dsr}%
            </p>
          </div>

          <div className="flex gap-3 mb-6">
            <div className={`flex-1 rounded-lg p-3 text-center ${result.bankOk ? 'bg-green-50 border border-green-300' : 'bg-red-50 border border-red-300'}`}>
              <p className="text-xs text-slate-600 mb-1">비교 예시 (40%)</p>
              <p className={`text-sm font-semibold ${result.bankOk ? 'text-green-700' : 'text-red-600'}`}>
                {result.bankOk ? '이내' : '초과'}
              </p>
            </div>
            <div className={`flex-1 rounded-lg p-3 text-center ${result.nonBankOk ? 'bg-green-50 border border-green-300' : 'bg-red-50 border border-red-300'}`}>
              <p className="text-xs text-slate-600 mb-1">비교 예시 (50%)</p>
              <p className={`text-sm font-semibold ${result.nonBankOk ? 'text-green-700' : 'text-red-600'}`}>
                {result.nonBankOk ? '이내' : '초과'}
              </p>
            </div>
          </div>

          <div className="space-y-3 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">연소득</span>
              <span className="text-slate-900">{formatNumber(result.annualIncome)}원</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">연간 원리금 상환액</span>
              <span className="text-slate-900">{formatNumber(result.annualRepayment)}원</span>
            </div>
          </div>

          <div className="mb-4 p-4 rounded-lg bg-white glassmorphism glass-panel" style={{ borderTop: '2px solid #0f766e' }}>
            <p className="text-xs text-slate-600 mb-1">소득의 40%를 가정한 월 상환 여유액</p>
            <p className="text-lg font-bold" style={{ color: category.color }}>
              {formatNumber(Math.max(0, Math.floor(result.annualIncome * 0.4 / 12 - result.annualRepayment / 12)))}원/월
            </p>
            <p className="text-xs text-gray-500 mt-1">
              연소득의 40%를 12로 나눈 뒤 현재 월 상환액을 뺀 값입니다.
            </p>
          </div>

          <p className="mb-4 text-sm text-amber-800">입력한 월 상환액으로만 계산했습니다. 스트레스 금리와 대출별 인정 만기를 반영한 심사 결과와 다를 수 있습니다.</p>

          <div className="mb-4">
            <p className="text-sm text-slate-600 mb-2">계산식</p>
            <pre className="text-xs text-slate-600 bg-white p-3 rounded-lg whitespace-pre-wrap font-mono glassmorphism glass-panel">
              {`연간 원리금 상환액  ${formatNumber(result.annualRepayment)}원
÷ 연소득           ${formatNumber(result.annualIncome)}원
× 100
────────────────────────────────
DSR                ${result.dsr}%

비교 예시 기준 (40%):  ${result.bankOk ? '이내' : '초과'}
비교 예시 기준 (50%): ${result.nonBankOk ? '이내' : '초과'}`}
            </pre>
          </div>

        </div>
      )}

      <div className="premium-card p-6 mt-4">
        <h2 className="text-lg font-semibold text-slate-900 mb-3">DSR vs DTI 차이</h2>
        <div className="text-sm text-slate-600 space-y-2">
          <p><strong className="text-slate-900">DSR</strong>: 모든 대출의 원금 + 이자 상환액 합계 ÷ 연소득</p>
          <p><strong className="text-slate-900">DTI</strong>: 주담대 원리금 + 기타 대출 이자만 합계 ÷ 연소득</p>
        </div>
        <Link href="/tools/realty/dti" className="mt-3 inline-block text-sm font-medium hover:underline cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 min-h-[44px] min-w-[44px]" style={{ color: category.color }}>
          → DTI 계산기로 이동
        </Link>
      </div>
      {result && <ActionInsight calculatorId="dsr" />}
    </CalculatorLayout>
  );
}
