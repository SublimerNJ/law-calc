'use client';

import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';
import { familyCost, SERVICE_FEE_UNIT } from '@/lib/calc/court-cost';

const tool = TOOLS.find(t => t.id === 'family-court')!;
const category = CATEGORIES.find(c => c.id === 'court')!;
const cases = {
  divorce: '재판상 이혼 (나류)',
  damages: '이혼에 따른 위자료 (다류)',
  division: '재산분할 (마류)',
  custody: '양육비 또는 친권자 지정 1건 (마류)',
  support: '부양료 심판 1건 (마류)',
  inheritance: '상속재산분할 (마류)',
};
const field = 'mt-2 w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900';

export default function FamilyCourtPage() {
  const [kind, setKind] = useState<keyof typeof cases>('divorce');
  const [amount, setAmount] = useState('');
  const [parties, setParties] = useState('2');
  const [result, setResult] = useState<ReturnType<typeof familyCost> | null>(null);
  const [error, setError] = useState('');
  const needsAmount = kind === 'damages' || kind === 'division' || kind === 'inheritance';

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setKind(i ? 'division' : 'divorce');
      setAmount(i ? '20000000' : '');
      setParties('2');
      setResult(null);
      setError('');
    }}>
      <form className="premium-card p-6 mb-4 space-y-5 text-sm text-slate-700"
        onChange={() => { setResult(null); setError(''); }}
        onSubmit={event => {
          event.preventDefault();
          try {
            setResult(familyCost(kind, Number(amount.replace(/,/g, '')), Number(parties)));
          } catch (ex) {
            if (!(ex instanceof RangeError)) throw ex;
            setError(ex.message);
          }
        }}
      >
        <h2 className="text-lg font-semibold">서면 접수 1건의 초기 비용</h2>
        <label className="block">사건 유형
          <select className={field} value={kind} onChange={event => {
            setKind(event.target.value as keyof typeof cases);
            setAmount('');
          }}>
            {Object.entries(cases).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </label>
        {needsAmount && (
          <label className="block">
            {kind === 'inheritance' ? '공유물분할청구에 준해 확인한 소가 (원)' : '청구금액 (원)'}
            <input className={field} inputMode="numeric" required pattern="[0-9]+(,[0-9]{3})*"
              placeholder="예시 20,000,000" value={amount} onChange={event => setAmount(event.target.value)} />
            {kind === 'inheritance' && <span>상속재산 전체 시가와 소가는 다를 수 있습니다. 본인 지분을 반영한 소가를 먼저 확인하세요.</span>}
          </label>
        )}
        <label className="block">송달료를 납부할 당사자 수 (양측 합계)
          <input className={field} type="number" min={2} step={1} required value={parties}
            onChange={event => setParties(event.target.value)} />
        </label>
        <p>자녀나 부양권리자 1명에 대한 청구를 가정합니다. 청구를 여러 개 병합할 때는 아래 기준을 확인하세요.</p>
        {error && <p role="alert" className="text-red-700">{error}</p>}
        <button data-calculate className="w-full py-3 rounded-lg font-semibold text-white bg-teal-800">계산하기</button>
      </form>
      {result && (
        <div aria-live="polite" className="premium-card p-6 space-y-3">
          <h2 className="text-lg font-semibold">{cases[kind]} 접수 비용</h2>
          <p>인지액 {result.stamp.toLocaleString('ko-KR')}원</p>
          <p>송달료 {parties}명 × {result.rounds}회 × {SERVICE_FEE_UNIT.toLocaleString('ko-KR')}원 = {result.service.toLocaleString('ko-KR')}원</p>
          <p className="text-xl text-teal-800 font-bold">합계 {result.total.toLocaleString('ko-KR')}원</p>
          <ActionInsight calculatorId="family-court" amount={result.total} />
        </div>
      )}
    </CalculatorLayout>
  );
}
