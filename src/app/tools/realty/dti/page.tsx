'use client';

import { ActionInsight } from '@/components/ui/ActionInsight';
import { useState } from 'react';
import Link from 'next/link';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';

const tool = TOOLS.find(t => t.id === 'dti')!;
const category = CATEGORIES.find(c => c.id === 'realty')!;

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

export default function DtiPage() {
  const [annualIncome, setAnnualIncome] = useState('');
  const [monthlyMortgage, setMonthlyMortgage] = useState('');
  const [monthlyOtherInterest, setMonthlyOtherInterest] = useState('');
  const [ratio, setRatio] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [result, setResult] = useState<{
    dti: number;
    comparisonRate: number;
    annualMortgage: number;
    annualOtherInterest: number;
    isOver: boolean;
  } | null>(null);

  const handleNumberChange = (setter: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setter(e.target.value.replace(/[^0-9]/g, ''));
  };

  const handleCalculate = () => {
    setError(null);
    setWarning(null);

    const income = parseInt(annualIncome, 10);
    const mortgage = parseInt(monthlyMortgage, 10) || 0;

    if (!annualIncome || !income || income <= 0) {
      setError('연소득을 입력해주세요.');
      setResult(null);
      return;
    }
    if (!monthlyMortgage) {
      setError('주택담보대출 월 원리금을 입력해주세요. (없으면 0을 입력해주세요.)');
      setResult(null);
      return;
    }
    if (mortgage < 0) {
      setError('주택담보대출 월 원리금은 0 이상이어야 합니다.');
      setResult(null);
      return;
    }

    if (income > 1_000_000_000) {
      setWarning('연소득이 10억원을 초과합니다. 입력값을 확인해주세요.');
    }

    const otherInterest = parseInt(monthlyOtherInterest, 10) || 0;
    if (income <= 1_000_000_000 && (mortgage + otherInterest) * 12 > income) {
      setWarning('연간 상환액이 연소득을 초과합니다. DTI가 100%를 넘을 수 있습니다.');
    }

    const annualMortgage = mortgage * 12;
    const annualOther = otherInterest * 12;
    const dti = ((annualMortgage + annualOther) / income) * 100;
    const comparison = Number(ratio);
    if (!ratio || !Number.isFinite(comparison) || comparison < 0 || comparison > 100) {
      setError('비교할 비율을 0~100% 사이로 입력하세요.');
      setResult(null);
      return;
    }

    setResult({
      dti: Math.round(dti * 10) / 10,
      comparisonRate: comparison,
      annualMortgage,
      annualOtherInterest: annualOther,
      isOver: dti > comparison,
    });
  };

  return (
    <CalculatorLayout
      tool={tool}
      category={category}
      onExample={(i) => {
        setAnnualIncome('48000000');
        setMonthlyMortgage('1100000');
        setMonthlyOtherInterest(i === 0 ? '100000' : '140000');
        setRatio('30');
        setResult(null);
        setError(null);
        setWarning(null);
      }}
    >
      <div className="premium-card p-6 mb-4" onChange={() => { setResult(null); setError(null); setWarning(null); }}>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">계산 정보 입력</h2>

        <div className="mb-4">
          <label htmlFor="dti-income" className="block text-sm text-slate-600 mb-2">연소득 (원) <span className="text-red-500">*</span></label>
          <input id="dti-income"
            type="text"
            inputMode="numeric"
            value={annualIncome ? parseInt(annualIncome).toLocaleString('ko-KR') : ''}
            onChange={handleNumberChange(setAnnualIncome)}
            placeholder="예: 60,000,000"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
          {annualIncome && (
            <p className="text-xs text-gray-500 mt-1">
              {formatNumber(parseInt(annualIncome))}원
            </p>
          )}
        </div>

        <div className="mb-4">
          <label htmlFor="dti-mortgage" className="block text-sm text-slate-600 mb-2">주택담보대출 월 원리금 상환액 (원) <span className="text-red-500">*</span></label>
          <input id="dti-mortgage"
            type="text"
            inputMode="numeric"
            value={monthlyMortgage ? parseInt(monthlyMortgage).toLocaleString('ko-KR') : ''}
            onChange={handleNumberChange(setMonthlyMortgage)}
            placeholder="예: 1,500,000"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
          {monthlyMortgage && (
            <p className="text-xs text-gray-500 mt-1">
              월 {formatNumber(parseInt(monthlyMortgage))}원 (연 {formatNumber(parseInt(monthlyMortgage) * 12)}원)
            </p>
          )}
        </div>

        <div className="mb-4">
          <label htmlFor="dti-interest" className="block text-sm text-slate-600 mb-2">기타 대출 월 이자 상환액 (원, 없으면 0)</label>
          <input id="dti-interest"
            type="text"
            inputMode="numeric"
            value={monthlyOtherInterest ? parseInt(monthlyOtherInterest).toLocaleString('ko-KR') : ''}
            onChange={handleNumberChange(setMonthlyOtherInterest)}
            placeholder="예: 200,000"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
          {monthlyOtherInterest && parseInt(monthlyOtherInterest) > 0 && (
            <p className="text-xs text-gray-500 mt-1">
              월 {formatNumber(parseInt(monthlyOtherInterest))}원 (연 {formatNumber(parseInt(monthlyOtherInterest) * 12)}원)
            </p>
          )}
        </div>

        <div className="mb-6">
          <label htmlFor="compare-rate" className="block text-sm text-slate-600 mb-2">비교할 DTI 비율 (%) *</label>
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
            <p className="text-sm text-slate-600 mb-1">현재 DTI</p>
            <p className="text-2xl font-bold" style={{ color: category.color }}>
              {result.dti.toFixed(1)}%
            </p>
          </div>

          <div className="mb-4">
            <p className="text-sm text-slate-600 mb-1">비교 기준 DTI</p>
            <p className="text-lg text-slate-900">{result.comparisonRate}%</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-slate-600 mb-1">연간 주담대 원리금</p>
              <p className="text-slate-900">{formatNumber(result.annualMortgage)}원</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">연간 기타 이자</p>
              <p className="text-slate-900">{formatNumber(result.annualOtherInterest)}원</p>
            </div>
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
              {`(연간 주담대 원리금 + 기타 이자) ÷ 연소득 = DTI%

DTI = (주담대 연간 원리금 + 기타대출 연간 이자) ÷ 연소득 × 100
    = (${formatNumber(result.annualMortgage)}원 + ${formatNumber(result.annualOtherInterest)}원) ÷ ${formatNumber(parseInt(annualIncome))}원 × 100
    = ${result.dti.toFixed(1)}%  (비교 기준: ${result.comparisonRate}%)`}
            </pre>
          </div>

        </div>
      )}

      <div className="premium-card p-6 mt-4">
        <h2 className="text-lg font-semibold text-slate-900 mb-3">DTI vs DSR 차이</h2>
        <div className="text-sm text-slate-600 space-y-2">
          <p><strong className="text-slate-900">DTI</strong>: 주담대 원리금 + 기타 대출 <u>이자만</u> 합계 ÷ 연소득</p>
          <p><strong className="text-slate-900">DSR</strong>: 모든 대출의 원금 + 이자 <u>전체</u> 상환액 ÷ 연소득</p>
        </div>
        <Link href="/tools/realty/dsr" className="mt-3 inline-block text-sm font-medium hover:underline cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 min-h-[44px] min-w-[44px]" style={{ color: category.color }}>
          → DSR 계산기로 이동
        </Link>
      </div>
      {result && <ActionInsight calculatorId="dti" />}
    </CalculatorLayout>
  );
}
