'use client';

import { maternity, MATERNITY_UPPER, type BirthType, type CompanySize } from '@/lib/calc/maternity';
import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';

const tool = TOOLS.find(t => t.id === 'maternity-leave')!;
const category = CATEGORIES.find(c => c.id === 'labor')!;

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

const MIN_WAGE_MONTHLY = 2_156_880;
type Result = ReturnType<typeof maternity>;

export default function MaternityLeavePage() {
  const [birthType, setBirthType] = useState<BirthType>('single');
  const [companySize, setCompanySize] = useState<CompanySize>('sme');
  const [monthlyWage, setMonthlyWage] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  const handleCalculate = () => {
    setError(null);
    setWarning(null);

    const wage = parseInt(monthlyWage.replace(/,/g, ''), 10);
    if (!wage || wage <= 0) {
      setError('월 통상임금을 입력해주세요.');
      setResult(null);
      return;
    }

    if (!Number.isSafeInteger(wage) || wage > Number.MAX_SAFE_INTEGER/120) {
      setError('원 단위 금액을 다시 확인하세요.');
      setResult(null);
      return;
    }
    if (wage < MIN_WAGE_MONTHLY) {
      setWarning('통상임금이 월 209시간 기준 최저임금보다 낮습니다. 실제 소정근로시간에 따른 급여 하한은 이 계산에 포함되지 않아 고용센터 확인이 필요합니다.');
    }
    setResult(maternity(wage,birthType,companySize));
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setResult(null);
    setMonthlyWage(e.target.value.replace(/[^0-9]/g, ''));
  };

  const tabClass = (active: boolean) =>
    `flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
      active ? 'seg-on' : 'seg-off'
    }`;

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setMonthlyWage('2500000');
      setBirthType(i === 0 ? 'single' : 'preterm');
      setCompanySize(i === 0 ? 'sme' : 'large');
      setResult(null);
      setError(null);
      setWarning(null);
    }}>
      <div className="premium-card p-6 mb-4" onChange={() => { setResult(null); setError(null); setWarning(null); }}>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">계산 정보 입력</h2>

        {/* Birth type */}
        <div className="mb-4">
          <label className="block text-sm text-slate-600 mb-2">출산 유형</label>
          <div className="flex gap-2">
            <button aria-pressed={birthType === 'single'} onClick={() => { setResult(null); setBirthType('single'); }} className={tabClass(birthType === 'single')}>단태아</button>
            <button aria-pressed={birthType === 'preterm'} onClick={() => { setResult(null); setBirthType('preterm'); }} className={tabClass(birthType === 'preterm')}>미숙아 단태</button>
            <button aria-pressed={birthType === 'multiple'} onClick={() => { setResult(null); setBirthType('multiple'); }} className={tabClass(birthType === 'multiple')}>다태아</button>
          </div>
        </div>

        {/* Company size */}
        <div className="mb-4">
          <label className="block text-sm text-slate-600 mb-2">기업 규모</label>
          <div className="flex gap-2">
            <button aria-pressed={companySize === 'sme'} onClick={() => { setResult(null); setCompanySize('sme'); }} className={tabClass(companySize === 'sme')}>우선지원대상기업</button>
            <button aria-pressed={companySize === 'large'} onClick={() => { setResult(null); setCompanySize('large'); }} className={tabClass(companySize === 'large')}>그 외 기업</button>
          </div>
        </div>

        {/* Monthly ordinary wage */}
        <div className="mb-6">
          <label htmlFor="maternity-wage" className="block text-sm text-slate-600 mb-2">월 통상임금 (원) *</label>
          <input
            id="maternity-wage" type="text"
            inputMode="numeric"
            value={monthlyWage ? parseInt(monthlyWage).toLocaleString('ko-KR') : ''}
            onChange={handleNumberChange}
            placeholder="예: 2,500,000"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
          <p className="text-xs text-gray-500 mt-1">2026 고용보험 상한: 월 {formatNumber(MATERNITY_UPPER)}원 / 최저임금 기준: 월 {formatNumber(MIN_WAGE_MONTHLY)}원</p>
        </div>

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
        {warning && <p className="text-orange-500 text-sm mb-3">{warning}</p>}

        <button
          data-calculate
          onClick={handleCalculate}
          className="w-full bg-teal-700 hover:bg-teal-900 text-white font-semibold py-3 rounded-lg transition-colors"
        >
          계산하기
        </button>
      </div>

      {result && (
        <div className="premium-card p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">계산 결과</h2>

          <div className="bg-white rounded-xl p-5 mb-4 text-center glassmorphism glass-panel">
            <p className="text-sm text-slate-600 mb-1">고용보험 지급액</p>
            <p className="text-3xl font-bold text-teal-800">{formatNumber(result.insuranceTotal)}원</p>
          </div>

          {result.employerTotal > 0 && (
            <div className="bg-white rounded-xl p-4 mb-4 text-center glassmorphism glass-panel">
              <p className="text-sm text-slate-600 mb-1">사업주 부담액</p>
              <p className="text-2xl font-bold text-slate-900">{formatNumber(result.employerTotal)}원</p>
            </div>
          )}

          <p className="mb-5 text-lg font-bold text-center">예상 합계 {formatNumber(result.grandTotal)}원</p>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">총 출산휴가일수</span>
              <span className="text-slate-900">{result.totalLeaveDays}일</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">고용보험 지급일수</span>
              <span className="text-slate-900">{result.insuranceDays}일</span>
            </div>
            {result.employerDays > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">사업주 부담 기간</span>
                <span className="text-slate-900">{result.employerDays}일</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">하루 환산액 (통상임금)</span>
              <span className="text-slate-900">{formatNumber(result.dailyOrdinaryWage)}원</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">하루 환산액 (고용보험)</span>
              <span className="text-slate-900">{formatNumber(result.dailyPayment)}원</span>
            </div>
            {result.capApplied && (
              <p className="text-xs text-amber-800">* 고용보험 상한(월 {formatNumber(MATERNITY_UPPER)}원) 적용</p>
            )}
          </div>

          <div className="mt-6 p-4 bg-slate-100/50 rounded-lg glassmorphism glass-panel">
            <p className="text-xs font-semibold text-slate-600 mb-1">계산식</p>
            <pre className="text-xs font-mono text-slate-600 bg-white rounded p-2 mb-3 whitespace-pre-wrap glassmorphism glass-panel">
{`고용보험 = 월 통상임금과 220만 원 중 작은 금액 × ${result.insuranceDays}일 ÷ 30
사업주 = ${companySize==='sme'?'월 통상임금 중 220만 원 초과분':'월 통상임금'} × ${birthType==='multiple'?75:60}일 ÷ 30
하루 환산액은 표시용이며, 원 미만은 각 부담액을 합산하기 직전에 버립니다.`}
            </pre>
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong className="text-slate-600">법적 근거:</strong> 근로기준법 제74조(출산전후휴가), 고용보험법 제76조
            </p>
            <p className="text-xs text-gray-500 mt-2">
              * 실제 지급액은 고용보험 심사에 따라 달라질 수 있습니다.
            </p>
          </div>
        </div>
      )}

      {result !== null && (
        <ActionInsight 
          calculatorId="maternity-leave" 
          amount={result.grandTotal} 
        />
      )}
    </CalculatorLayout>
  );
}
