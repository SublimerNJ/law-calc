'use client';

import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { actionData } from '@/lib/action-data';

const tool = TOOLS.find(t => t.id === 'securities-tax')!;
const category = CATEGORIES.find(c => c.id === 'tax')!;

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

type MarketType = 'kospi' | 'kosdaq' | 'konex' | 'kotc' | 'unlisted';

// 2026년 기준 세율 (증권거래세법 제8조, 2026.1.1 시행)
// 코스피: 증권거래세 0.05% + 농어촌특별세 0.15% (농어촌특별세법 제5조 제1항 제6호)
// 코스닥: 0.20%, 코넥스: 0.10%, K-OTC: 0.20%, 비상장: 0.35%
const MARKETS: { value: MarketType; label: string; rate: number; hasAgriTax: boolean; agriRate?: number }[] = [
  { value: 'kospi', label: '코스피 (유가증권시장)', rate: 0.0005, hasAgriTax: true, agriRate: 0.0015 },
  { value: 'kosdaq', label: '코스닥', rate: 0.0020, hasAgriTax: false },
  { value: 'konex', label: '코넥스', rate: 0.001, hasAgriTax: false },
  { value: 'kotc', label: 'K-OTC', rate: 0.0020, hasAgriTax: false },
  { value: 'unlisted', label: '비상장 주식', rate: 0.0035, hasAgriTax: false },
];

const AGRI_TAX_RATE = 0.0015;

export default function SecuritiesTaxPage() {
  const [marketType, setMarketType] = useState<MarketType>('kospi');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [result, setResult] = useState<{
    transferAmount: number;
    marketLabel: string;
    rate: number;
    securitiesTax: number;
    agriTax: number;
    total: number;
    hasAgriTax: boolean;
  } | null>(null);

  const handleCalculate = () => {
    setError(null);
    setWarning(null);

    const raw = parseInt(amount.replace(/[^0-9]/g, ''), 10);

    if (!raw || raw <= 0) {
      setError('양도(매도)가액을 입력해주세요.');
      setResult(null);
      return;
    }

    if (raw > 50_000_000_000) {
      setWarning('양도가액이 500억원을 초과합니다. 입력값을 확인해주세요.');
    }

    const market = MARKETS.find(m => m.value === marketType)!;
    const securitiesTax = Math.floor(raw * market.rate);
    const agriTax = market.hasAgriTax ? Math.floor(raw * (market.agriRate ?? AGRI_TAX_RATE)) : 0;
    const total = securitiesTax + agriTax;

    setResult({
      transferAmount: raw,
      marketLabel: market.label,
      rate: market.rate,
      securitiesTax,
      agriTax,
      total,
      hasAgriTax: market.hasAgriTax,
    });
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value.replace(/[^0-9]/g, ''));
  };

  return (
    <CalculatorLayout
      tool={tool}
      category={category}
      onExample={(i) => {
        setMarketType(i === 0 ? 'kospi' : 'kosdaq');
        setAmount('5000000');
        setResult(null);
        setError(null);
        setWarning(null);
      }}
    >
      <div className="premium-card p-6 mb-4" onChange={() => { setResult(null); setError(null); setWarning(null); }}>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">계산 정보 입력</h2>

        <div className="mb-4">
          <label htmlFor="securities-tax-market" className="block text-sm text-slate-600 mb-2">거래 유형</label>
          <select id="securities-tax-market"
            value={marketType}
            onChange={e => { setMarketType(e.target.value as MarketType); setResult(null); }}
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          >
            {MARKETS.map(m => (
              <option key={m.value} value={m.value}>
                {m.label} (세율 {(m.rate * 100).toFixed(2)}%)
              </option>
            ))}
          </select>
        </div>

        <div className="mb-6">
          <label htmlFor="securities-tax-amount" className="block text-sm text-slate-600 mb-2">양도(매도)가액 (원) *</label>
          <input id="securities-tax-amount"
            type="text"
            inputMode="numeric"
            value={amount ? parseInt(amount).toLocaleString('ko-KR') : ''}
            onChange={handleAmountChange}
            placeholder="예: 100,000,000"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
          {amount && (
            <p className="text-xs text-gray-500 mt-1">{parseInt(amount).toLocaleString('ko-KR')}원</p>
          )}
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

      {result && (
        <div className="premium-card p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">계산 결과</h2>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-slate-600 mb-1">양도가액</p>
              <p className="text-lg text-slate-900">{formatNumber(result.transferAmount)}원</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">거래 유형</p>
              <p className="text-lg text-slate-900">{result.marketLabel}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">적용 세율</p>
              <p className="text-lg text-slate-900">{(result.rate * 100).toFixed(2)}%</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">증권거래세</p>
              <p className="text-lg text-slate-900">{formatNumber(result.securitiesTax)}원</p>
            </div>
          </div>

          {result.hasAgriTax && (
            <div className="mb-4">
              <p className="text-sm text-slate-600 mb-1">농어촌특별세 (0.15%)</p>
              <p className="text-lg text-slate-900">{formatNumber(result.agriTax)}원</p>
            </div>
          )}

          <div className="mb-4">
            <p className="text-sm text-slate-600 mb-1">합계 세액</p>
            <p className="text-2xl font-bold" style={{ color: category.color }}>
              {formatNumber(result.total)}원
            </p>
          </div>

          <div className="mb-4 p-3 rounded-lg bg-teal-500/10 border border-blue-500/30">
            <p className="text-sm text-teal-800">
              2026년 기준: 코스피 증권거래세 0.05% + 농어촌특별세 0.15%, 코스닥·K-OTC 0.20%, 코넥스 0.10%, 비상장 0.35%
            </p>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200">
            <p className="text-xs font-semibold text-slate-600 mb-1">계산식</p>
            <pre className="text-xs font-mono text-slate-600 bg-white rounded p-2 mb-3 whitespace-pre-wrap glassmorphism glass-panel">
{`양도금액 × 세율 = 증권거래세
코스피: 증권거래세 0.05% + 농어촌특별세 0.15%
코스닥·K-OTC: 0.20%, 코넥스: 0.10%, 비상장: 0.35%`}
            </pre>
            <p className="text-xs text-gray-500">
              법적 근거: 증권거래세법 제8조(세율) — 2026년 기준. 코스피는 증권거래세 0.05%이며, 농어촌특별세법 제5조 제1항 제6호에 따라 농어촌특별세 0.15%가 별도 부과됩니다.
            </p>
          </div>
        </div>
      )}

      {result && actionData['securities-tax'] && (
        <ActionInsight calculatorId="securities-tax" amount={result.total} />
      )}
    </CalculatorLayout>
  );
}
