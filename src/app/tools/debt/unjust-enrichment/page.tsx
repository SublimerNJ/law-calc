'use client';

import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';

const tool = TOOLS.find(t => t.id === 'unjust-enrichment')!;
const category = CATEGORIES.find(c => c.id === 'debt')!;

function calculateUnjustEnrichment(principal: number, acquiredDate: Date, returnDate: Date) {
  const days = Math.floor((returnDate.getTime() - acquiredDate.getTime()) / (1000 * 60 * 60 * 24));
  const interest = Math.floor(principal * 5 * days / 36_500);
  const total = principal + interest;
  return { principal, interest, total, days };
}

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

export default function UnjustEnrichmentPage() {
  const [principal, setPrincipal] = useState('');
  const [acquiredDate, setAcquiredDate] = useState('');
  const [returnDate, setReturnDate] = useState(new Date().toISOString().split('T')[0]);
  const [beneficiaryType, setBeneficiaryType] = useState<'good' | 'bad'>('bad');
  const [result, setResult] = useState<ReturnType<typeof calculateUnjustEnrichment> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  const handlePrincipalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    setPrincipal(raw);
  };

  const handleCalculate = () => {
    setError(null);
    setWarning(null);
    const p = parseInt(principal, 10);

    if (!principal || !Number.isSafeInteger(p) || (beneficiaryType === 'bad' && p <= 0)) {
      setError('부당이득 금액을 입력해주세요.');
      setResult(null);
      return;
    }

    if (!acquiredDate || !returnDate) {
      setError('계산 구간의 두 날짜를 입력하세요.');
      setResult(null);
      return;
    }

    if (p > 999_000_000_000_000) {
      setWarning('금액이 999조원을 초과합니다. 입력값을 확인해주세요.');
    }

    const acq = new Date(acquiredDate);
    const ret = new Date(returnDate);

    if (acq > ret) {
      setError('취득일이 반환 기준일보다 늦을 수 없습니다.');
      setResult(null);
      return;
    }

    setResult(calculateUnjustEnrichment(p, acq, ret));
  };

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setPrincipal(i === 0 ? '3650000' : '800000');
      setAcquiredDate('2026-04-01');
      setReturnDate('2026-04-21');
      setBeneficiaryType(i === 0 ? 'bad' : 'good');
      setResult(null);
      setError(null);
      setWarning(null);
    }}>
      <div className="premium-card p-6 mb-4" onChange={() => { setResult(null); setWarning(null); setError(null); }}>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">계산 정보 입력</h2>

        <div className="mb-4">
          <label className="block text-sm text-slate-600 mb-2">{beneficiaryType === 'good' ? '현존이익' : '반환 원금'} (원) *</label>
          <p className="text-xs text-gray-500 mb-1">선의를 선택했다면 남아 있다고 확인한 이익만 입력하세요.</p>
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
          <label className="block text-sm text-slate-600 mb-2">계산 시작 기준일 *</label>
          <input
            type="date"
            value={acquiredDate}
            onChange={e => setAcquiredDate(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm text-slate-600 mb-2">반환 기준일 *</label>
          <input
            type="date"
            value={returnDate}
            onChange={e => setReturnDate(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm text-slate-600 mb-2">수익자 유형</label>
          <div className="flex gap-4">
            {[
              { value: 'good' as const, label: '선의(善意) 수익자' },
              { value: 'bad' as const, label: '악의(惡意) 수익자' },
            ].map(opt => (
              <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="beneficiaryType"
                  checked={beneficiaryType === opt.value}
                  onChange={() => setBeneficiaryType(opt.value)}
                  className="accent-[#06b6d4]"
                />
                <span className="text-sm text-slate-600">{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        {error && (
          <div className="mt-3 mb-4 p-3 rounded-lg bg-red-50 border border-red-200">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}
        {warning && <p className="text-orange-500 text-sm mt-2 mb-3">{warning}</p>}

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
            <p className="text-sm text-slate-600 mb-1">{beneficiaryType === 'good' ? '입력한 현존이익' : '부당이득 원금'}</p>
            <p className="text-lg text-slate-900">{formatNumber(result.principal)}원</p>
          </div>

          {beneficiaryType === 'bad' && (
            <div className="mb-4">
              <p className="text-sm text-slate-600 mb-1">법정이자 (연 5%)</p>
              <p className="text-lg text-slate-900">{formatNumber(result.interest)}원</p>
            </div>
          )}

          <div className="mb-4">
            <p className="text-sm text-slate-600 mb-1">반환 합계</p>
            <p className="text-2xl font-bold" style={{ color: category.color }}>
              {formatNumber(beneficiaryType === 'bad' ? result.total : result.principal)}원
            </p>
            {beneficiaryType === 'good' && (
              <p className="text-xs text-gray-500 mt-1">선의 수익자는 현존이익 한도 내 반환 (이자 미포함)</p>
            )}
          </div>

          <div className="mb-4">
            <p className="text-sm text-slate-600 mb-1">기간</p>
            <p className="text-lg text-slate-900">{formatNumber(result.days)}일</p>
          </div>

          <div className={`mb-4 p-3 rounded-lg ${beneficiaryType === 'good' ? 'bg-cyan-50 border border-cyan-200' : 'bg-red-50 border border-red-200'}`}>
            {beneficiaryType === 'good' ? (
              <p className="text-sm text-cyan-700">
                선의인 기간에는 입력한 현존이익만 표시합니다. 법률상 원인이 없음을 나중에 알았다면 이후 기간을 나누어 검토하세요.
              </p>
            ) : (
              <p className="text-sm text-red-600 font-semibold">
                악의 수익자는 받은 이익 전부 + 이자(악의인 기간) + 손해배상 책임 (민법 제748조 제2항, 제749조). 민법 제379조 법정이율 연 5% 적용.
              </p>
            )}
          </div>

           {beneficiaryType === 'bad' && <div className="mt-4 pt-4 border-t border-slate-200">
            <p className="text-xs font-semibold text-slate-600 mb-2">계산식</p>
            <p className="text-xs text-gray-500 font-mono">원금 × 5% × 일수/365 = 이자</p>
            <p className="text-xs text-gray-500 font-mono mt-1">원금 + 이자 = 합계</p>
          </div>}
          <div className="mt-3 pt-3 border-t border-slate-200">
            <p className="text-xs text-gray-500">
              법적 근거: 민법 제741조(부당이득의 내용), 제748조 제1항(선의 수익자 현존이익 반환), 제748조 제2항(악의 수익자 전액+이자+손해배상), 제749조(수익자의 악의인정), 제379조(법정이율 연 5%)
            </p>
            <p className="text-xs text-gray-500 mt-1">
              선의의 수익자가 패소한 경우에는 민법 제749조 제2항에 따라 소를 제기한 때부터 악의의 수익자로 봅니다.
            </p>
          </div>
        </div>
      )}


      <div className="premium-card p-6 mt-4">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">부당이득 반환 청구</h2>
        <ol className="space-y-3">
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-slate-900" style={{ backgroundColor: '#06b6d4' }}>1</span>
            <span className="text-sm text-slate-600">내용증명으로 반환 요구</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-slate-900" style={{ backgroundColor: '#06b6d4' }}>2</span>
            <span className="text-sm text-slate-600">지급명령 신청 (간편, 인지대 1/10)</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-slate-900" style={{ backgroundColor: '#06b6d4' }}>3</span>
            <span className="text-sm text-slate-600">이의 시 소송 전환</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-slate-900" style={{ backgroundColor: '#06b6d4' }}>4</span>
            <span className="text-sm text-slate-600">반환청구권을 행사할 수 있었던 시점과 적용 시효 확인</span>
          </li>
        </ol>
      </div>
      {result !== null && (
        <div className="mt-6">
          <ActionInsight
            calculatorId="unjust-enrichment"
            amount={beneficiaryType === 'bad' ? result.total : result.principal}
          />
        </div>
      )}

    </CalculatorLayout>
  );
}
