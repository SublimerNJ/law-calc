'use client';

import { useState } from 'react';
import { roundWon } from '@/lib/calc/round-won';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';

const tool = TOOLS.find(t => t.id === 'annual-leave-pay')!;
const category = CATEGORIES.find(c => c.id === 'labor')!;

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

const WORK_HOUR_OPTIONS = [
  { value: 209, label: '월 209시간 (주 40시간·유급 주휴 8시간)' },
  { value: 226, label: '월 226시간 (별도 기준을 확인한 경우)' },
];

export default function AnnualLeavePayPage() {
  const [unusedDays, setUnusedDays] = useState('');
  const [monthlyWage, setMonthlyWage] = useState('');
  const [monthlyBaseHours, setMonthlyBaseHours] = useState(209);
  const [result, setResult] = useState<{
    totalPay: number;
    dailyWage: number;
    hourlyWage: number;
    monthlyBaseHours: number;
    days: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  const handleCalculate = () => {
    setError(null);
    setWarning(null);

    const wage = parseInt(monthlyWage.replace(/[^0-9]/g, ''), 10);
    if (!wage || wage <= 0) {
      setError('월 통상임금을 입력해주세요.');
      setResult(null);
      return;
    }

    const days = Number(unusedDays);
    if (!unusedDays || isNaN(days) || days <= 0) {
      setError('미사용 연차일수를 입력해주세요.');
      setResult(null);
      return;
    }

    const newWarnings: string[] = [];
    if (days > 25) {
      newWarnings.push('한 해의 연차는 장기근속 가산분을 포함해 최대 25일입니다. 첫해 월별 휴가와 다음 해 연차를 합쳤다면 각 기간의 사용·정산 내역을 따로 확인하세요.');
    }
    if (wage > 100_000_000) {
      newWarnings.push('월 통상임금이 1억원을 초과합니다. 확인해주세요.');
    }
    if (newWarnings.length > 0) {
      setWarning(newWarnings.join(' '));
    }

    const hundredths = Math.round(days * 100);
    if (!Number.isSafeInteger(wage * 8 * hundredths)) {
      setError('입력 금액과 일수가 너무 큽니다. 원과 일 단위를 확인해 주세요.');
      setResult(null);
      return;
    }
    const hourlyWage = wage / monthlyBaseHours;
    const dailyWage = hourlyWage * 8;
    const totalPay = roundWon(wage * 8 * hundredths / (monthlyBaseHours * 100));

    setResult({ totalPay, dailyWage, hourlyWage, monthlyBaseHours, days });
  };

  const handleWageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    setMonthlyWage(raw);
  };

  const handleUnusedDaysChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (/^\d*(?:\.\d{0,2})?$/.test(e.target.value)) setUnusedDays(e.target.value);
  };

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setUnusedDays(i === 0 ? '3' : '5');
      setMonthlyWage(i === 0 ? '2508000' : '3000000');
      setMonthlyBaseHours(209);
      setResult(null);
      setError(null);
      setWarning(null);
    }}>
      <div className="premium-card p-6 mb-4" onChange={() => { setResult(null); setError(null); setWarning(null); }}>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">계산 정보 입력</h2>

        <div className="mb-4">
          <label className="block text-sm text-slate-600 mb-2">미사용 연차일수 (일) <span className="text-red-500">*</span></label>
          <input
            type="text"
            inputMode="decimal"
            value={unusedDays}
            onChange={handleUnusedDaysChange}
            placeholder="예: 5"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
          <p className="text-xs text-gray-500 mt-1">
            이미 사용하거나 정산한 날을 뺍니다. 반차가 남았다면 0.5일로 입력하세요. 정확히 1년 만에 계약이 끝나면 통상 15일이 추가되지 않습니다.
          </p>
        </div>

        <div className="mb-4">
          <label className="block text-sm text-slate-600 mb-2">월 통상임금 (원) <span className="text-red-500">*</span></label>
          <input
            type="text"
            inputMode="numeric"
            value={monthlyWage ? parseInt(monthlyWage).toLocaleString('ko-KR') : ''}
            onChange={handleWageChange}
            placeholder="예: 2,090,000"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
          {monthlyWage && (
            <p className="text-xs text-gray-500 mt-1">
              {parseInt(monthlyWage).toLocaleString('ko-KR')}원
            </p>
          )}
        </div>

        <div className="mb-6">
          <label className="block text-sm text-slate-600 mb-2">월 통상임금 산정 기준시간 (하루 8시간 가정)</label>
          <div className="flex flex-col gap-3">
            {WORK_HOUR_OPTIONS.map(opt => (
              <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="monthlyHours"
                  checked={monthlyBaseHours === opt.value}
                  onChange={() => setMonthlyBaseHours(opt.value)}
                  className="accent-[#f59e0b]"
                />
                <span className="text-sm text-slate-600">{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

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

          {result.totalPay === 0 && (
            <div className="mb-4 p-4 rounded-lg bg-yellow-50 border border-yellow-200">
              <p className="text-sm text-yellow-700">
                연차수당이 0원입니다. 임금 정보를 확인해주세요.
              </p>
            </div>
          )}

          <div className="mb-4">
            <p className="text-sm text-slate-600 mb-1">연차수당 합계</p>
            <p className="text-2xl font-bold" style={{ color: category.color }}>
              {formatNumber(result.totalPay)}원
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-slate-600 mb-1">1일 통상임금</p>
              <p className="text-lg text-slate-900">{formatNumber(result.dailyWage)}원</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">시간당 통상임금</p>
              <p className="text-lg text-slate-900">{formatNumber(result.hourlyWage)}원</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">미사용 연차일수</p>
              <p className="text-lg text-slate-900">{result.days}일</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">월 기준시간</p>
              <p className="text-lg text-slate-900">{result.monthlyBaseHours}시간</p>
            </div>
          </div>

          <div className="mb-4">
            <p className="text-sm text-slate-600 mb-2">계산식</p>
            <pre className="text-xs text-slate-600 bg-white p-3 rounded-lg whitespace-pre-wrap font-mono glassmorphism glass-panel">
              {`시급 × 8시간 × 미사용일수 = 연차수당

시급 = 월 통상임금 ÷ 월 기준시간
     = ${formatNumber(parseInt(monthlyWage))}원 ÷ ${result.monthlyBaseHours}시간 ≈ ${formatNumber(result.hourlyWage)}원/시간
1일 통상임금 ≈ ${formatNumber(result.dailyWage)}원
합계 = 월 통상임금 × 8 × ${result.days} ÷ ${result.monthlyBaseHours}
     ≈ ${formatNumber(result.totalPay)}원 (합계에서 원 단위 반올림)`}
            </pre>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200">
            <p className="text-xs text-gray-500">
              이 결과는 통상임금을 기준으로 합니다. 취업규칙 등에서 평균임금을 정했거나 적법한 연차 사용 촉진 절차를 거친 경우 정산액이 달라질 수 있습니다.
            </p>
          </div>
          <ActionInsight calculatorId="annual-leave-pay" amount={result.totalPay} />
        </div>
      )}

      <div className="premium-card p-6 mt-4">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">연차수당 미지급 시</h2>
        <ol className="space-y-3">
          {[
            { color: '#f59e0b', text: '휴가대장과 급여명세서로 미지급 일수와 금액을 확인합니다.' },
            { color: '#ef4444', text: '고용노동부 1350에서 상담하거나 노동포털에서 임금체불 진정을 접수할 수 있습니다.' },
            { color: '#10b981', text: '각 수당의 지급기일과 임금채권의 3년 소멸시효를 확인합니다.' },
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
    </CalculatorLayout>
  );
}
