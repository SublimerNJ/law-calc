'use client';

import { useState } from 'react';
import { absenceBenefit2026, MAX_COMPENSATION_2026, MIN_COMPENSATION_2026 } from '@/lib/calc/labor-benefits';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';

const tool = TOOLS.find(t => t.id === 'industrial-accident')!;
const category = CATEGORIES.find(c => c.id === 'labor')!;

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

// 장해등급별 일시금 일수
const DISABILITY_LUMP_DAYS: Record<number, number> = {
  1: 1474, 2: 1309, 3: 1155, 4: 1012, 5: 869, 6: 737, 7: 616,
  8: 495, 9: 385, 10: 297, 11: 220, 12: 154, 13: 99, 14: 55,
};

// 장해등급별 연금 일수 (1~7급만)
const DISABILITY_PENSION_DAYS: Record<number, number> = {
  1: 329, 2: 291, 3: 257, 4: 224, 5: 193, 6: 164, 7: 138,
};

// 2026년 전문간병인 기준
const NURSING_DAILY = { fullTime: 53_060, partTime: 35_370 };

type BenefitType = 'absence' | 'disability' | 'nursing';
type PaymentType = 'lump' | 'pension';
type NursingType = 'fullTime' | 'partTime';

interface AbsenceResult { type: 'absence'; dailyBenefit: number; totalDays: number; total: number }
interface DisabilityResult { type: 'disability'; grade: number; paymentType: PaymentType; dailyWage: number; days: number; total: number; monthlyPension?: number }
interface NursingResult { type: 'nursing'; nursingType: NursingType; dailyAmount: number; totalDays: number; total: number }
type Result = AbsenceResult | DisabilityResult | NursingResult;

export default function IndustrialAccidentPage() {
  const [benefitType, setBenefitType] = useState<BenefitType>('absence');
  // Absence
  const [dailyWage, setDailyWage] = useState('');
  const [absenceDays, setAbsenceDays] = useState('');
  // Disability
  const [disabilityGrade, setDisabilityGrade] = useState(10);
  const [paymentType, setPaymentType] = useState<PaymentType>('lump');
  const [disabilityDailyWage, setDisabilityDailyWage] = useState('');
  // Nursing
  const [nursingType, setNursingType] = useState<NursingType>('fullTime');
  const [nursingDays, setNursingDays] = useState('');

  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  const handleCalculate = () => {
    setError(null);
    setWarning(null);
    setResult(null);

    if (benefitType === 'absence') {
      const wage = parseInt(dailyWage.replace(/,/g, ''), 10);
      const days = parseInt(absenceDays.replace(/,/g, ''), 10);
      if (!Number.isSafeInteger(wage) || wage <= 0) {
        setError('평균임금(원/일)을 입력해주세요.');
        setResult(null);
        return;
      }
      if (!Number.isSafeInteger(days) || days <= 0 || days > 1_000_000) {
        setError('요양으로 취업하지 못한 전체 일수를 입력해주세요.');
        setResult(null);
        return;
      }
      const benefit = absenceBenefit2026(wage, days);
      if (!benefit) {
        setError('일 평균임금의 70%가 2026년 최저 보상기준의 80% 이하입니다. 저소득 근로자 특례에 해당하므로 제54조에 따른 지급액을 근로복지공단에 확인하세요.');
        return;
      }
      if (wage > MAX_COMPENSATION_2026 && days > 3) {
        setWarning('2026년 최고 보상기준 금액 268,299원으로 평균임금을 제한했습니다.');
      }
      setResult({ type: 'absence', totalDays: days, ...benefit });
    } else if (benefitType === 'disability') {
      const wage = parseInt(disabilityDailyWage.replace(/,/g, ''), 10);
      if (!Number.isSafeInteger(wage) || wage <= 0) {
        setError('평균임금(원/일)을 입력해주세요.');
        setResult(null);
        return;
      }
      if (wage < MIN_COMPENSATION_2026 || wage > MAX_COMPENSATION_2026) {
        setError('2026년 일반 보상기준 범위(82,560~268,299원) 밖의 입력입니다. 근로복지공단의 급여 산정용 평균임금을 확인하세요.');
        return;
      }
      if (paymentType === 'pension' && disabilityGrade > 7) {
        setError('연금은 1~7급에만 적용됩니다.');
        setResult(null);
        return;
      }
      if (paymentType === 'lump') {
        const days = DISABILITY_LUMP_DAYS[disabilityGrade];
        setResult({ type: 'disability', grade: disabilityGrade, paymentType: 'lump', dailyWage: wage, days, total: wage * days });
      } else {
        const days = DISABILITY_PENSION_DAYS[disabilityGrade];
        const monthlyPension = Math.floor((wage * days) / 12);
        setResult({ type: 'disability', grade: disabilityGrade, paymentType: 'pension', dailyWage: wage, days, total: wage * days, monthlyPension });
      }
    } else {
      const days = parseInt(nursingDays.replace(/,/g, ''), 10);
      if (!Number.isSafeInteger(days) || days <= 0 || days > 1_000_000) {
        setError('간병일수를 입력해주세요.');
        setResult(null);
        return;
      }
      if (days > 1095) {
        setWarning('간병일수가 3년을 초과합니다. 확인해주세요.');
      }
      const dailyAmount = NURSING_DAILY[nursingType];
      setResult({ type: 'nursing', nursingType, dailyAmount, totalDays: days, total: dailyAmount * days });
    }
  };

  const handleNumberChange = (setter: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    if (/^[0-9,]*$/.test(e.target.value)) setter(e.target.value.replaceAll(',', ''));
  };

  const tabClass = (active: boolean) =>
    `flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
      active ? 'seg-on' : 'seg-off'
    }`;

  const handleTabChange = (type: BenefitType) => {
    setBenefitType(type);
    setResult(null);
    setError(null);
    setWarning(null);
  };

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      handleTabChange(i === 0 ? 'absence' : 'disability');
      setDailyWage(i === 0 ? '150000' : '');
      setAbsenceDays(i === 0 ? '4' : '');
      setDisabilityDailyWage(i === 1 ? '120000' : '');
      setDisabilityGrade(10);
      setPaymentType('lump');
      setNursingType('fullTime');
      setNursingDays('');
    }}>
      <div className="premium-card p-6 mb-4" onChange={() => { setResult(null); setWarning(null); setError(null); }}>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">2026년 산재보험급여 유형 선택</h2>
        <p className="mb-4 text-sm text-zinc-600">일반 근로자 기준으로 고령자 감액, 재요양, 부분휴업, 해외 거주 외국인 특례는 반영하지 않습니다. 휴업급여는 취업하지 못한 기간 전체를 입력하세요.</p>

        <div className="flex gap-2 mb-6">
          <button onClick={() => handleTabChange('absence')} className={tabClass(benefitType === 'absence')}>
            휴업급여
          </button>
          <button onClick={() => handleTabChange('disability')} className={tabClass(benefitType === 'disability')}>
            장해급여
          </button>
          <button onClick={() => handleTabChange('nursing')} className={tabClass(benefitType === 'nursing')}>
            간병급여
          </button>
        </div>

        {benefitType === 'absence' && (
          <>
            <div className="mb-4">
              <label htmlFor="dailyWage" className="block text-sm text-slate-600 mb-2">평균임금 (원/일) *</label>
              <input
                type="text" inputMode="numeric"
                id="dailyWage"
                value={dailyWage ? parseInt(dailyWage).toLocaleString('ko-KR') : ''}
                onChange={handleNumberChange(setDailyWage)}
                placeholder="예: 100,000"
                className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="absenceDays" className="block text-sm text-slate-600 mb-2">요양으로 취업하지 못한 전체 일수 (일) *</label>
              <input
                type="text" inputMode="numeric"
                id="absenceDays"
                value={absenceDays}
                onChange={handleNumberChange(setAbsenceDays)}
                placeholder="예: 30"
                className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
              />
            </div>
          </>
        )}

        {benefitType === 'disability' && (
          <>
            <div className="mb-4">
              <label htmlFor="disabilityDailyWage" className="block text-sm text-slate-600 mb-2">평균임금 (원/일) *</label>
              <input
                type="text" inputMode="numeric"
                id="disabilityDailyWage"
                value={disabilityDailyWage ? parseInt(disabilityDailyWage).toLocaleString('ko-KR') : ''}
                onChange={handleNumberChange(setDisabilityDailyWage)}
                placeholder="예: 100,000"
                className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="disabilityGrade" className="block text-sm text-slate-600 mb-2">장해등급</label>
              <select
                id="disabilityGrade"
                value={disabilityGrade}
                onChange={e => {
                  const grade = Number(e.target.value);
                  setDisabilityGrade(grade);
                  if (grade <= 3) setPaymentType('pension');
                  if (grade > 7) setPaymentType('lump');
                }}
                className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
              >
                {Array.from({ length: 14 }, (_, i) => i + 1).map(g => (
                  <option key={g} value={g}>{g}급</option>
                ))}
              </select>
            </div>
            <div className="mb-6">
              <label className="block text-sm text-slate-600 mb-2">지급방식</label>
              <div className="flex gap-2">
                <button disabled={disabilityGrade <= 3} onClick={() => { setPaymentType('lump'); setResult(null); }} className={tabClass(paymentType === 'lump') + ' disabled:opacity-40'}>일시금 (4~14급)</button>
                <button
                  disabled={disabilityGrade > 7}
                  onClick={() => { setPaymentType('pension'); setResult(null); }}
                  className={`${tabClass(paymentType === 'pension')} ${disabilityGrade > 7 ? 'opacity-40 cursor-not-allowed' : ''}`}
                >
                  연금 (1~7급)
                </button>
              </div>
            </div>
          </>
        )}

        {benefitType === 'nursing' && (
          <>
            <div className="mb-4">
              <label className="block text-sm text-slate-600 mb-2">치유 후 전문간병인 간병유형</label>
              <div className="flex gap-2">
                <button onClick={() => { setNursingType('fullTime'); setResult(null); }} className={tabClass(nursingType === 'fullTime')}>상시간병</button>
                <button onClick={() => { setNursingType('partTime'); setResult(null); }} className={tabClass(nursingType === 'partTime')}>수시간병</button>
              </div>
            </div>
            <div className="mb-6">
              <label htmlFor="nursingDays" className="block text-sm text-slate-600 mb-2">간병일수 (일) *</label>
              <input
                type="text" inputMode="numeric"
                id="nursingDays"
                value={nursingDays}
                onChange={handleNumberChange(setNursingDays)}
                placeholder="예: 30"
                className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
              />
            </div>
          </>
        )}

        {error && <p className="text-red-700 text-sm mb-3">{error}</p>}
        {warning && <p className="text-orange-800 text-sm mb-3">{warning}</p>}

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

          {result.type === 'absence' && (
            <>
              <div className="bg-white rounded-xl p-5 mb-4 text-center glassmorphism glass-panel">
                <p className="text-sm text-slate-600 mb-1">총 휴업급여</p>
                <p className="text-3xl font-bold text-teal-800">{formatNumber(result.total)}원</p>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">1일 휴업급여</span>
                  <span className="text-slate-900">{formatNumber(result.dailyBenefit)}원</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">요양으로 취업하지 못한 전체 일수</span>
                  <span className="text-slate-900">{formatNumber(result.totalDays)}일</span>
                </div>
                {result.totalDays <= 3 && (
                  <p className="text-sm text-zinc-700">취업하지 못한 기간이 총 3일 이내라 휴업급여가 발생하지 않습니다.</p>
                )}
              </div>
            </>
          )}

          {result.type === 'disability' && (
            <>
              <div className="bg-white rounded-xl p-5 mb-4 text-center glassmorphism glass-panel">
                <p className="text-sm text-slate-600 mb-1">
                  {result.paymentType === 'lump' ? '장해급여 일시금' : '장해급여 연금 (연간)'}
                </p>
                <p className="text-3xl font-bold text-teal-800">
                  {result.paymentType === 'lump' ? `${formatNumber(result.total)}원` : `${formatNumber(result.total)}원/년`}
                </p>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">장해등급</span>
                  <span className="text-slate-900">{result.grade}급</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">평균임금</span>
                  <span className="text-slate-900">{formatNumber(result.dailyWage)}원/일</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">{result.paymentType === 'lump' ? '일시금 일수' : '연금 일수'}</span>
                  <span className="text-slate-900">{result.days}일</span>
                </div>
                {result.monthlyPension && (
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">월 연금액</span>
                    <span className="text-slate-900">{formatNumber(result.monthlyPension)}원/월</span>
                  </div>
                )}
              </div>
            </>
          )}

          {result.type === 'nursing' && (
            <>
              <div className="bg-white rounded-xl p-5 mb-4 text-center glassmorphism glass-panel">
                <p className="text-sm text-slate-600 mb-1">총 간병급여</p>
                <p className="text-3xl font-bold text-teal-800">{formatNumber(result.total)}원</p>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">간병유형</span>
                  <span className="text-slate-900">{result.nursingType === 'fullTime' ? '상시간병' : '수시간병'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">1일 간병급여</span>
                  <span className="text-slate-900">{formatNumber(result.dailyAmount)}원</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">간병일수</span>
                  <span className="text-slate-900">{formatNumber(result.totalDays)}일</span>
                </div>
              </div>
            </>
          )}

          <div className="mt-6 p-4 bg-slate-100/50 rounded-lg glassmorphism glass-panel">
            <p className="text-xs font-semibold text-slate-600 mb-1">계산식</p>
            {result.type === 'absence' && (
              <pre className="text-xs font-mono text-slate-600 bg-white rounded p-2 mb-3 whitespace-pre-wrap glassmorphism glass-panel">
취업하지 못한 전체 기간이 4일 이상이면 평균임금 × 70% × 전체 일수로 계산합니다. 합계는 원 단위로 반올림합니다.
              </pre>
            )}
            {result.type === 'disability' && (
              <pre className="text-xs font-mono text-slate-600 bg-white rounded p-2 mb-3 whitespace-pre-wrap glassmorphism glass-panel">
{`평균임금 × 등급별 일수 = 장해급여 일시금
(연금: 평균임금 × 연금일수 ÷ 12 = 월 연금액)`}
              </pre>
            )}
            {result.type === 'nursing' && (
              <pre className="text-xs font-mono text-slate-600 bg-white rounded p-2 mb-3 whitespace-pre-wrap glassmorphism glass-panel">
{`전문간병인 1일 급여(상시 53,060원 / 수시 35,370원) × 실제 간병일수`}
              </pre>
            )}
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong className="text-slate-600">법적 근거:</strong> 산업재해보상보험법 제52조(휴업급여), 제57조(장해급여), 제61조(간병급여)
            </p>
            <p className="text-xs text-gray-500 mt-2">
              * 실제 급여액은 근로복지공단 심사에 따라 달라질 수 있습니다.
            </p>
          </div>
        </div>
      )}

      {result !== null && (
        <ActionInsight calculatorId="industrial-accident" amount={result.total} />
      )}
    </CalculatorLayout>
  );
}
