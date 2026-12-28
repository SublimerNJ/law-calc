'use client';

import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';
import { civilCost, SERVICE_FEE_UNIT } from '@/lib/calc/court-cost';

const tool = TOOLS.find(t => t.id === 'lawsuit-cost')!;
const category = CATEGORIES.find(c => c.id === 'court')!;

type FilingMethod = 'offline' | 'ecourt';

const UNREALISTIC_LIMIT = 100_000_000_000;

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

interface CalcResult {
  offlineStampFee: number;
  offlineServiceFee: number;
  offlineTotal: number;
  ecourtStampFee: number;
  ecourtServiceFee: number;
  ecourtTotal: number;
  serviceRounds: number;
  plaintiffs: number;
  defendants: number;
  savings: number;
  levelLabel: string;
  isSmallClaims: boolean;
}

export default function LawsuitCostPage() {
  const [amount, setAmount] = useState('');
  const [plaintiffCount, setPlaintiffCount] = useState('1');
  const [defendantCount, setDefendantCount] = useState('1');
  const [level, setLevel] = useState<1 | 2 | 3>(1);
  const [filingMethod, setFilingMethod] = useState<FilingMethod>('offline');
  const [result, setResult] = useState<CalcResult | null>(null);
  const [error, setError] = useState('');
  const [warning, setWarning] = useState('');

  const handleCalculate = () => {
    setError('');
    setWarning('');
    const val = parseInt(amount.replace(/,/g, ''), 10);
    const plaintiffs = Number(plaintiffCount);
    const defendants = Number(defendantCount);

    if (!amount || isNaN(val)) {
      setError('소가를 입력해주세요.');
      setResult(null);
      return;
    }
    if (val <= 0) {
      setError('금액은 0보다 커야 합니다.');
      setResult(null);
      return;
    }
    if (!Number.isSafeInteger(plaintiffs) || plaintiffs < 1 || plaintiffs > 1_000_000) {
      setError('원고 수는 1~1,000,000 사이의 정수로 입력하세요.');
      setResult(null);
      return;
    }
    if (!Number.isSafeInteger(defendants) || defendants < 1 || defendants > 1_000_000) {
      setError('피고 수는 1~1,000,000 사이의 정수로 입력하세요.');
      setResult(null);
      return;
    }

    if (val > UNREALISTIC_LIMIT) {
      setWarning('입력값이 비현실적으로 큽니다. 확인해주세요.');
    }

    const cost = civilCost(val, plaintiffs + defendants, level);
    const { stamp: offlineStampFee, service: offlineServiceFee, rounds: serviceRounds, total: offlineTotal } = cost;
    const isSmallClaims = serviceRounds === 10;
    const ecourtStampFee = offlineStampFee * 9 / 10;
    const ecourtServiceFee = offlineServiceFee;
    const ecourtTotal = ecourtStampFee + ecourtServiceFee;
    const savings = offlineTotal - ecourtTotal;
    const levelLabel = level === 1 ? '1심' : level === 2 ? '항소심' : '상고심';

    setResult({
      offlineStampFee, offlineServiceFee, offlineTotal,
      ecourtStampFee, ecourtServiceFee, ecourtTotal,
      serviceRounds, plaintiffs, defendants, savings, levelLabel, isSmallClaims,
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
  };

  const displayAmount = amount ? parseInt(amount, 10).toLocaleString('ko-KR') : '';

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setAmount(i ? '30000001' : '20000000');
      setPlaintiffCount('1');
      setDefendantCount('1');
      setLevel(1);
      setFilingMethod(i ? 'offline' : 'ecourt');
      setResult(null);
      setError('');
      setWarning('');
    }}>
      <div className="premium-card p-6 mb-4" onChange={() => { setResult(null); setError(''); setWarning(''); }}>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">계산 정보 입력</h2>

        <div className="mb-4">
          <label htmlFor="lawsuit-cost-1" className="block text-sm text-slate-600 mb-2">
            소가 (원) <span className="text-red-500">(필수)</span>
          </label>
          <p className="text-xs text-gray-500 mb-1">금전 청구 1건 기준입니다. 항소·상고는 불복하는 금액을 입력하세요.</p>
          <input
              id="lawsuit-cost-1"
            type="text"
            inputMode="numeric"
            value={displayAmount}
            onChange={handleAmountChange}
            placeholder="예: 50,000,000"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="lawsuit-cost-2" className="block text-sm text-slate-600 mb-2">원고 수</label>
            <input
              id="lawsuit-cost-2"
              type="number"
              min={1}
              value={plaintiffCount}
              onChange={e => setPlaintiffCount(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
            />
          </div>
          <div>
            <label htmlFor="lawsuit-cost-3" className="block text-sm text-slate-600 mb-2">피고 수</label>
            <input
              id="lawsuit-cost-3"
              type="number"
              min={1}
              value={defendantCount}
              onChange={e => setDefendantCount(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm text-slate-600 mb-2">심급 선택</label>
          <div className="flex flex-wrap gap-4">
            {([
              { value: 1 as const, label: '1심' },
              { value: 2 as const, label: '항소심 (인지대 1.5배)' },
              { value: 3 as const, label: '상고심 (인지대 2배)' },
            ]).map(opt => (
              <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="level"
                  checked={level === opt.value}
                  onChange={() => setLevel(opt.value)}
                  className="accent-[#3b82f6]"
                />
                <span className="text-sm text-slate-600">{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm text-slate-600 mb-2">접수 방법</label>
          <div className="flex flex-wrap gap-4">
            {([
              { value: 'offline' as FilingMethod, label: '오프라인 (법원 창구)' },
              { value: 'ecourt' as FilingMethod, label: '전자소송 (인터넷)' },
            ]).map(opt => (
              <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="filingMethod"
                  checked={filingMethod === opt.value}
                  onChange={() => setFilingMethod(opt.value)}
                  className="accent-[#3b82f6]"
                />
                <span className="text-sm text-slate-600">{opt.label}</span>
              </label>
            ))}
          </div>
          {filingMethod === 'ecourt' && (
            <p className="text-xs text-gray-500 mt-1">전자 제출 시 인지액의 90%를 적용합니다. 송달료는 양쪽 당사자 기준으로 예납액을 비교합니다.</p>
          )}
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

      {result && (
        <>
          {result.isSmallClaims && (
            <div className="premium-card p-4 mb-4 bg-teal-50 border border-blue-200">
              <p className="text-sm font-semibold text-teal-900">소액사건 자동 적용</p>
              <p className="text-xs text-teal-800 mt-1">1심 금전 청구 3,000만 원 이하로 송달료 {result.serviceRounds}회분을 적용했습니다.</p>
            </div>
          )}
          <div className="premium-card p-6 mb-4">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              {filingMethod === 'ecourt' ? '전자소송' : '오프라인'} 소송비용 ({result.levelLabel})
            </h2>

            <table className="w-full mb-4">
              <tbody>
                <tr className="border-b border-slate-200">
                  <td className="py-3 text-sm text-slate-600">인지대</td>
                  <td className="py-3 text-right text-slate-900 font-medium">
                    {formatNumber(filingMethod === 'ecourt' ? result.ecourtStampFee : result.offlineStampFee)}원
                  </td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-3 text-sm text-slate-600">
                    송달료 ({result.plaintiffs + result.defendants}명 × {result.serviceRounds}회 × {formatNumber(SERVICE_FEE_UNIT)}원)
                  </td>
                  <td className="py-3 text-right text-slate-900 font-medium">
                    {formatNumber(filingMethod === 'ecourt' ? result.ecourtServiceFee : result.offlineServiceFee)}원
                  </td>
                </tr>
                <tr>
                  <td className="py-3 text-sm font-semibold text-slate-900">합계</td>
                  <td className="py-3 text-right text-2xl font-bold" style={{ color: category.color }}>
                    {formatNumber(filingMethod === 'ecourt' ? result.ecourtTotal : result.offlineTotal)}원
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="premium-card p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">오프라인 vs 전자소송 비교</h2>

            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left text-xs text-gray-500 py-2">항목</th>
                  <th className="text-right text-xs text-gray-500 py-2">오프라인</th>
                  <th className="text-right text-xs text-gray-500 py-2">전자소송</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-200/50">
                  <td className="py-2.5 text-slate-600">인지대</td>
                  <td className={`py-2.5 text-right ${filingMethod === 'offline' ? 'font-semibold' : 'text-slate-600'}`}>
                    {formatNumber(result.offlineStampFee)}원
                  </td>
                  <td className={`py-2.5 text-right ${filingMethod === 'ecourt' ? 'font-semibold' : 'text-slate-600'}`}>
                    {formatNumber(result.ecourtStampFee)}원
                  </td>
                </tr>
                <tr className="border-b border-slate-200/50">
                  <td className="py-2.5 text-slate-600">
                    송달료
                  </td>
                  <td className={`py-2.5 text-right ${filingMethod === 'offline' ? 'font-semibold' : 'text-slate-600'}`}>
                    {formatNumber(result.offlineServiceFee)}원
                    <span className="block text-xs text-gray-400">{result.plaintiffs + result.defendants}명 × {result.serviceRounds}회</span>
                  </td>
                  <td className={`py-2.5 text-right ${filingMethod === 'ecourt' ? 'font-semibold' : 'text-slate-600'}`}>
                    {formatNumber(result.ecourtServiceFee)}원
                    <span className="block text-xs text-gray-400">{result.plaintiffs + result.defendants}명 × {result.serviceRounds}회</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 font-semibold text-slate-900">합계</td>
                  <td className="py-2.5 text-right font-semibold" style={{ color: filingMethod === 'offline' ? category.color : '#9ca3af' }}>
                    {formatNumber(result.offlineTotal)}원
                  </td>
                  <td className="py-2.5 text-right font-semibold" style={{ color: filingMethod === 'ecourt' ? category.color : '#9ca3af' }}>
                    {formatNumber(result.ecourtTotal)}원
                  </td>
                </tr>
              </tbody>
            </table>

            {result.savings > 0 && (
              <div className="mt-4 p-3 rounded-lg bg-green-50 border border-green-200">
                <p className="text-sm text-green-700">
                  전자소송 이용 시 절약: {formatNumber(result.savings)}원
                </p>
              </div>
            )}

            <div className="mt-4 pt-4 border-t border-slate-200">
              <p className="text-xs text-gray-500">
                민사소송 등 인지법 제2조·제3조·제16조에 따른 계산입니다. 결제 수수료는 제외했습니다.
              </p>
              <p className="text-xs text-gray-500 mt-1">
                송달료: 2026년 7월부터 1회 {formatNumber(SERVICE_FEE_UNIT)}원 | 심급별 회수: 1심 15회(소액 10회), 항소심 12회, 상고심 8회
              </p>
              <p className="text-xs text-gray-500 mt-1">
                전자송달 여부와 실제 송달 횟수에 따라 사건 종료 후 돌려받는 잔액이 달라집니다.
              </p>
              <p className="text-xs text-gray-500 mt-1">
                본 계산기는 참고용이며, 실제 소송비용은 법원의 판단에 따릅니다
              </p>
            </div>
          </div>

          <ActionInsight calculatorId="lawsuit-cost" amount={filingMethod === 'ecourt' ? result.ecourtTotal : result.offlineTotal} />
        </>
      )}
    </CalculatorLayout>
  );
}
