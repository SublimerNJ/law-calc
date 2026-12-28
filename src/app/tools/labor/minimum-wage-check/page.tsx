'use client';

import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';

const tool = TOOLS.find(t => t.id === 'minimum-wage-check')!;
const category = CATEGORIES.find(c => c.id === 'labor')!;

// 2025년 최저임금: 10,030원/시간 (고용노동부 고시 제2024-44호)
// 2026년 최저임금: 10,320원/시간 (고용노동부 고시 제2025-38호)
const MINIMUM_WAGE_2026 = 10320;

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

interface WageCheckResult {
  actualHourly: number;
  isViolation: boolean;
  hourlyDiff: number;
  monthlyShortage: number;
  annualShortage: number;
  monthlyBaseHours: number;
}

function calculateFromMonthly(monthlySalary: number, monthlyHours: number): WageCheckResult {
  const monthlyBaseHours = monthlyHours;
  const actualHourly = monthlySalary / monthlyBaseHours;
  // 시급 표시에서 생기는 반올림 오차를 피하도록 월급으로 직접 비교한다.
  const minimumMonthly = MINIMUM_WAGE_2026 * monthlyBaseHours;
  const isViolation = monthlySalary < minimumMonthly;
  const monthlyShortage = Math.max(0, minimumMonthly - monthlySalary);
  const hourlyDiff = monthlyShortage / monthlyBaseHours;
  const annualShortage = monthlyShortage * 12;

  return { actualHourly, isViolation, hourlyDiff, monthlyShortage, annualShortage, monthlyBaseHours };
}

function calculateFromHourly(hourlyWage: number): WageCheckResult {
  const isViolation = hourlyWage < MINIMUM_WAGE_2026;
  const hourlyDiff = Math.max(0, MINIMUM_WAGE_2026 - hourlyWage);
  const monthlyBaseHours = 209;
  const monthlyShortage = Math.max(0, hourlyDiff * monthlyBaseHours);
  const annualShortage = monthlyShortage * 12;

  return { actualHourly: hourlyWage, isViolation, hourlyDiff, monthlyShortage, annualShortage, monthlyBaseHours };
}

export default function MinimumWageCheckPage() {
  const [mode, setMode] = useState<'monthly' | 'hourly'>('monthly');
  const [monthlySalary, setMonthlySalary] = useState('');
  const [monthlyHours, setMonthlyHours] = useState(209);
  const [hourlyWage, setHourlyWage] = useState('');
  const [result, setResult] = useState<WageCheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  const handleModeChange = (newMode: 'monthly' | 'hourly') => {
    setMode(newMode);
    setResult(null);
    setError(null);
    setWarning(null);
  };

  const handleCalculate = () => {
    setError(null);
    setWarning(null);

    if (mode === 'monthly') {
      const val = parseInt(monthlySalary.replace(/,/g, ''), 10);
      if (!Number.isSafeInteger(val) || val <= 0) {
        setError('임금을 입력해주세요.');
        setResult(null);
        return;
      }
      if (val > 100000000) {
        setWarning('월 급여가 1억원을 초과합니다. 확인해주세요.');
      }
      setResult(calculateFromMonthly(val, monthlyHours));
    } else {
      const val = parseInt(hourlyWage.replace(/,/g, ''), 10);
      if (!Number.isSafeInteger(val) || val <= 0) {
        setError('임금을 입력해주세요.');
        setResult(null);
        return;
      }
      if (val > 1000000) {
        setWarning('시간당 임금이 100만원을 초과합니다. 확인해주세요.');
      }
      setResult(calculateFromHourly(val));
    }
  };

  const handleNumberChange = (setter: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setter(e.target.value.replace(/[^0-9]/g, ''));
  };

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setMode(i === 0 ? 'monthly' : 'hourly');
      setMonthlySalary(i === 0 ? '2156879' : '');
      setHourlyWage(i === 0 ? '' : '10200');
      setMonthlyHours(209);
      setResult(null);
      setError(null);
      setWarning(null);
    }}>
      <div className="premium-card p-6 mb-4" onChange={() => { setResult(null); setError(null); setWarning(null); }}>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">계산 정보 입력</h2>

        {/* Tab toggle */}
        <div className="flex mb-6 bg-white rounded-lg p-1 glassmorphism glass-panel">
          <button
            onClick={() => handleModeChange('monthly')}
            className="flex-1 py-2 rounded-md text-sm font-semibold transition-colors"
            style={{
              backgroundColor: mode === 'monthly' ? category.color : 'transparent',
              color: mode === 'monthly' ? '#ffffff' : '#9ca3af',
            }}
          >
            월급 기준
          </button>
          <button
            onClick={() => handleModeChange('hourly')}
            className="flex-1 py-2 rounded-md text-sm font-semibold transition-colors"
            style={{
              backgroundColor: mode === 'hourly' ? category.color : 'transparent',
              color: mode === 'hourly' ? '#ffffff' : '#9ca3af',
            }}
          >
            시급 기준
          </button>
        </div>

        {mode === 'monthly' ? (
          <>
            <div className="mb-4">
              <label className="block text-sm text-slate-600 mb-2">
                월 급여 (원) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={monthlySalary ? parseInt(monthlySalary).toLocaleString('ko-KR') : ''}
                onChange={handleNumberChange(setMonthlySalary)}
                placeholder="예: 2,000,000"
                className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
              />
              <p className="text-xs text-gray-500 mt-1">
                매월 정기적으로 현금으로 지급하는 식대·교통비는 임금에 해당하면 포함합니다. 실비 정산이나 연장·야간·휴일 근로 대가는 구분하세요.
              </p>
            </div>

            <div className="mb-6">
              <label className="block text-sm text-slate-600 mb-2">월 최저임금 적용기준 시간</label>
              <div className="flex flex-col gap-2">
                {[
                  { value: 209, label: '209시간 (주 40시간·주휴 8시간)' },
                  { value: 226, label: '226시간 (별도 기준 확인 시)' },
                ].map(opt => (
                  <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="monthlyHours"
                      checked={monthlyHours === opt.value}
                      onChange={() => setMonthlyHours(opt.value)}
                      className="accent-[#f59e0b]"
                    />
                    <span className="text-sm text-slate-600">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="mb-6">
            <label className="block text-sm text-slate-600 mb-2">
              시간당 임금 (원) <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={hourlyWage ? parseInt(hourlyWage).toLocaleString('ko-KR') : ''}
              onChange={handleNumberChange(setHourlyWage)}
              placeholder="예: 9,860"
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
            />
          </div>
        )}

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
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

          <div className="mb-4">
            <span
              className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${result.isViolation ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}
            >
              {result.isViolation ? '입력액이 기준 미달' : '입력액이 기준 이상'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-slate-600 mb-1">실제 시급</p>
              <p className={`text-2xl font-bold ${result.isViolation ? 'text-red-600' : 'text-green-600'}`}>
                {formatNumber(result.actualHourly)}원
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">2026년 최저임금</p>
              <p className="text-2xl font-bold text-slate-900">
                {formatNumber(MINIMUM_WAGE_2026)}원
              </p>
            </div>
          </div>

          {result.isViolation && (
            <div className="space-y-3 mb-4 p-4 bg-red-50 rounded-lg border border-red-200">
              <div>
                <p className="text-sm text-slate-600 mb-1">차액 시급</p>
                <p className="text-lg font-semibold text-red-600">{formatNumber(result.hourlyDiff)}원</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">월 부족액</p>
                <p className="text-lg font-semibold text-red-600">{formatNumber(result.monthlyShortage)}원</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">같은 조건이 12개월간 계속될 때의 부족액</p>
                <p className="text-lg font-semibold text-red-600">{formatNumber(result.annualShortage)}원</p>
              </div>
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-slate-200">
            <p className="text-sm font-semibold text-slate-600 mb-2">계산식</p>
            <pre className="font-mono text-xs text-slate-600 bg-white rounded-lg p-3 whitespace-pre-wrap glassmorphism glass-panel">
{mode === 'monthly'
  ? `월급: ${monthlySalary ? parseInt(monthlySalary).toLocaleString('ko-KR') : 0}원\n÷ 기준시간 ${result.monthlyBaseHours}시간\n= 실제 시급: ${formatNumber(result.actualHourly)}원\nvs 최저임금: ${formatNumber(MINIMUM_WAGE_2026)}원`
  : `실제 시급: ${formatNumber(result.actualHourly)}원\nvs 최저임금: ${formatNumber(MINIMUM_WAGE_2026)}원\n차액: ${formatNumber(result.hourlyDiff)}원`}
            </pre>
            <p className="text-xs text-gray-500 mt-3">
              최저임금법 제6조와 2026년 고시 시급 10,320원을 적용했습니다. 환산 시급은 소수 셋째 자리까지 표시합니다.
            </p>
          </div>

          {result.isViolation && (
            <div className="mt-4 pt-4 border-t border-slate-200">
              <p className="text-xs text-gray-500">
                월급으로 비교하면 시급의 소수점 표시와 관계없이 월 기준액에서 월급을 직접 뺍니다. 수습 감액 등 별도 기준 적용 여부를 확인하세요.
              </p>
            </div>
          )}
        </div>
      )}

      {result !== null && result.isViolation && (
        <ActionInsight 
          calculatorId="minimum-wage-check" 
          amount={result.monthlyShortage || result.hourlyDiff || 0} 
        />
      )}
    </CalculatorLayout>
  );
}
