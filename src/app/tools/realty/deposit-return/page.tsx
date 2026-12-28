'use client';

import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';

const tool = TOOLS.find(t => t.id === 'deposit-return')!;
const category = CATEGORIES.find(c => c.id === 'realty')!;

interface Result {
  deposit: number;
  interest: number;
  total: number;
}

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

export default function DepositReturnPage() {
  const [deposit, setDeposit] = useState('');
  const [days, setDays] = useState('');
  const [rate, setRate] = useState('5');
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  const handleDepositChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    setDeposit(raw);
  };

  const handleCalculate = () => {
    setError(null);
    setWarning(null);

    const depositVal = parseInt(deposit, 10);
    const daysVal = parseInt(days, 10);
    const rateVal = Number(rate);

    if (!deposit || !Number.isSafeInteger(depositVal) || depositVal <= 0) {
      setError('보증금을 입력해주세요.');
      setResult(null);
      return;
    }
    if (!days || !Number.isSafeInteger(daysVal) || daysVal <= 0) {
      setError('반환 지연일수를 입력해주세요.');
      setResult(null);
      return;
    }
    if (!/^\d*\.?\d*$/.test(rate) || !Number.isFinite(rateVal) || rateVal <= 0) {
      setError('연체이자율을 입력해주세요.');
      setResult(null);
      return;
    }

    if (depositVal > 10_000_000_000) {
      setWarning('보증금이 100억원을 초과합니다. 입력값을 확인해주세요.');
    }

    // 소수 금리도 원 단위 절사 직전까지 분수로 계산한다.
    const [whole, fraction = ''] = rate.split('.');
    const numerator = BigInt(depositVal) * BigInt(whole + fraction) * BigInt(daysVal);
    const interest = Number(numerator / (BigInt(36_500) * BigInt('1' + '0'.repeat(fraction.length))));
    if (!Number.isSafeInteger(depositVal + interest)) {
      setError('합계가 계산 범위를 넘습니다. 보증금과 기간, 이율을 확인하세요.');
      setResult(null);
      return;
    }
    setResult({
      deposit: depositVal,
      interest,
      total: depositVal + interest,
    });
  };

  return (
    <CalculatorLayout
      tool={tool}
      category={category}
      onExample={(i) => {
        setDeposit(i === 0 ? '73000000' : '36500000');
        setDays(i === 0 ? '20' : '10');
        setRate('5');
        setResult(null);
        setError(null);
        setWarning(null);
      }}
    >
      <div className="premium-card p-6 mb-4" onChange={() => { setResult(null); setError(null); setWarning(null); }}>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">계산 정보 입력</h2>

        <div className="mb-4">
          <label htmlFor="deposit-return-deposit" className="block text-sm text-slate-600 mb-2">보증금 (원) *</label>
          <input id="deposit-return-deposit"
            type="text"
            inputMode="numeric"
            value={deposit ? parseInt(deposit).toLocaleString('ko-KR') : ''}
            onChange={handleDepositChange}
            placeholder="예: 100,000,000"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
          {deposit && (
            <p className="text-xs text-gray-500 mt-1">
              {parseInt(deposit).toLocaleString('ko-KR')}원
            </p>
          )}
        </div>

        <div className="mb-4">
          <label htmlFor="deposit-return-days" className="block text-sm text-slate-600 mb-2">반환 지연일수 (일) *</label>
          <input id="deposit-return-days"
            type="text"
            inputMode="numeric"
            value={days}
            onChange={e => setDays(e.target.value.replace(/[^0-9]/g, ''))}
            placeholder="예: 30"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
        </div>

        <div className="mb-6">
          <label htmlFor="deposit-return-rate" className="block text-sm text-slate-600 mb-2">연체이자율 (%) *</label>
          <input id="deposit-return-rate"
            type="text"
            inputMode="decimal"
            value={rate}
            onChange={e => setRate(e.target.value.replace(/[^0-9.]/g, ''))}
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
          />
          <p className="text-xs text-gray-500 mt-1">약정이나 다른 법률의 적용이 없을 때 민법상 연 5%를 가정합니다. 계약 종료와 주택 인도 또는 인도 제공 시점을 확인한 뒤 지연 일수를 입력하세요.</p>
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
            <p className="text-sm text-slate-600 mb-1">보증금 원금</p>
            <p className="text-lg text-slate-900">{formatNumber(result.deposit)}원</p>
          </div>

          <div className="mb-4">
            <p className="text-sm text-slate-600 mb-1">지연이자</p>
            <p className="text-lg text-slate-900">{formatNumber(result.interest)}원</p>
          </div>

          <div className="mb-4">
            <p className="text-sm text-slate-600 mb-1">합계 반환액</p>
            <p className="text-2xl font-bold" style={{ color: category.color }}>
              {formatNumber(result.total)}원
            </p>
          </div>

          <div className="mb-4">
            <p className="text-sm text-slate-600 mb-2">계산식</p>
            <pre className="text-xs text-slate-600 bg-white p-3 rounded-lg whitespace-pre-wrap font-mono glassmorphism glass-panel">
              {`보증금 반환 계산 (지연이자 포함)

지연이자 = 보증금 × 연체이자율(%) ÷ 100 × 지연일수 ÷ 365
합계 반환액 = 보증금 원금 + 지연이자

예시) 보증금 ${formatNumber(result.deposit)}원 × ${rate}% × ${days}일 ÷ 365
      = 지연이자 ${formatNumber(result.interest)}원
      = 합계 ${formatNumber(result.total)}원`}
            </pre>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200">
            <p className="text-xs text-gray-500">
              민법 제379조·제397조·제536조를 참고하세요. 집을 비운 뒤 임대인에게 알리지 않은 경우 인도 제공이 인정되지 않은 사례가 있습니다(대법원 2001다77697).
            </p>
          </div>

          <ActionInsight
            calculatorId="deposit-return"
            amount={result.deposit}
          />
        </div>
      )}

      {result !== null && (
        <div className="premium-card p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">보증금 반환을 위해 확인할 사항</h2>
          <div className="space-y-3">
            {[
              { step: '1', title: '통지 자료', desc: '계약 종료와 반환 요청을 언제 알렸는지 문자나 내용증명 등으로 확인하세요.' },
              { step: '2', title: '임차권등기명령', desc: '기존 대항력과 우선변제권을 유지하려면 전출·이사 전에 등기부에서 임차권등기가 완료됐는지 확인하세요.' },
              { step: '3', title: '지급명령 신청', desc: '채무자는 지급명령을 송달받은 날부터 2주 이내에 이의를 신청할 수 있습니다.' },
              { step: '4', title: '민사소송', desc: '직접 소송을 내거나 지급명령에 적법한 이의가 제기되면 다툼이 있는 부분을 소송으로 판단받습니다.' },
              { step: '5', title: '강제집행', desc: '확정판결이나 가집행 선고가 있는 판결 등 집행권원을 확인하고 압류할 재산을 파악하세요.' },
            ].map(item => (
              <div key={item.step} className="flex gap-3 items-start">
                <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ backgroundColor: category.color, color: '#fff' }}>
                  {item.step}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-600">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-lg bg-white border border-slate-200 glassmorphism glass-panel">
            <p className="text-xs text-slate-600">
              <strong className="text-slate-600">전세보증금 반환보증</strong>에 가입했다면 보증기관에 청구 요건과 기한, 필요한 서류를 확인하세요.
            </p>
          </div>
        </div>
      )}
    </CalculatorLayout>
  );
}
